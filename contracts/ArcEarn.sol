// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/// @title ArcEarn
/// @notice USDC escrow bounty marketplace with backend-free metadata on IPFS.
contract ArcEarn is ReentrancyGuard, Ownable {
    using SafeERC20 for IERC20;

    enum BountyStatus {
        Open,
        InProgress,
        UnderReview,
        Completed,
        Cancelled
    }

    struct Bounty {
        uint256 id;
        address creator;
        uint256 reward;
        uint256 deadline;
        BountyStatus status;
        string metadataURI;
        address winner;
    }

    struct Application {
        address applicant;
        string applicationURI;
        uint256 timestamp;
    }

    struct Submission {
        string submissionURI;
        uint256 timestamp;
    }

    struct Reputation {
        uint256 completedJobs;
        uint256 createdJobs;
        uint256 earnedAmount;
    }

    IERC20 public immutable usdc;
    bytes4 private constant APPLY_SELECTOR = bytes4(keccak256("apply(uint256,string)"));
    uint256 public nextBountyId = 1;

    mapping(uint256 => Bounty) private _bounties;
    mapping(uint256 => Application[]) private _applications;
    mapping(uint256 => Submission) private _submissions;
    mapping(uint256 => mapping(address => bool)) public hasApplied;
    mapping(address => Reputation) public reputation;
    address[] private _participants;
    mapping(address => bool) private _seenParticipant;

    event BountyCreated(
        uint256 indexed bountyId,
        address indexed creator,
        uint256 reward,
        uint256 deadline,
        string metadataURI
    );
    event Applied(uint256 indexed bountyId, address indexed applicant, string applicationURI);
    event WinnerSelected(uint256 indexed bountyId, address indexed winner);
    event SubmissionCreated(uint256 indexed bountyId, address indexed winner, string submissionURI);
    event RewardReleased(uint256 indexed bountyId, address indexed winner, uint256 reward);
    event BountyCancelled(uint256 indexed bountyId, address indexed creator);

    error InvalidAddress();
    error InvalidAmount();
    error InvalidDeadline();
    error EmptyURI();
    error BountyNotFound();
    error NotCreator();
    error NotWinner();
    error BountyNotOpen();
    error BountyNotInProgress();
    error BountyNotUnderReview();
    error AlreadyApplied();
    error WinnerAlreadySelected();
    error UnknownSelector();

    modifier existingBounty(uint256 bountyId) {
        if (_bounties[bountyId].id == 0) revert BountyNotFound();
        _;
    }

    constructor(address usdc_) Ownable(msg.sender) {
        if (usdc_ == address(0)) revert InvalidAddress();
        usdc = IERC20(usdc_);
    }

    fallback() external {
        if (msg.sig != APPLY_SELECTOR) revert UnknownSelector();
        (uint256 bountyId, string memory applicationURI) = abi.decode(msg.data[4:], (uint256, string));
        _apply(bountyId, applicationURI);
    }

    function createBounty(
        uint256 reward,
        uint256 deadline,
        string calldata metadataURI
    ) external nonReentrant returns (uint256 bountyId) {
        if (reward == 0) revert InvalidAmount();
        if (deadline <= block.timestamp) revert InvalidDeadline();
        if (bytes(metadataURI).length == 0) revert EmptyURI();

        bountyId = nextBountyId++;
        _bounties[bountyId] = Bounty({
            id: bountyId,
            creator: msg.sender,
            reward: reward,
            deadline: deadline,
            status: BountyStatus.Open,
            metadataURI: metadataURI,
            winner: address(0)
        });

        _trackParticipant(msg.sender);
        reputation[msg.sender].createdJobs += 1;
        usdc.safeTransferFrom(msg.sender, address(this), reward);

        emit BountyCreated(bountyId, msg.sender, reward, deadline, metadataURI);
    }

    function applyForBounty(uint256 bountyId, string calldata applicationURI) external {
        _apply(bountyId, applicationURI);
    }

    function _apply(uint256 bountyId, string memory applicationURI) internal existingBounty(bountyId) {
        Bounty storage bounty = _bounties[bountyId];
        if (bounty.status != BountyStatus.Open) revert BountyNotOpen();
        if (bytes(applicationURI).length == 0) revert EmptyURI();
        if (hasApplied[bountyId][msg.sender]) revert AlreadyApplied();

        hasApplied[bountyId][msg.sender] = true;
        _applications[bountyId].push(Application({
            applicant: msg.sender,
            applicationURI: applicationURI,
            timestamp: block.timestamp
        }));
        _trackParticipant(msg.sender);

        emit Applied(bountyId, msg.sender, applicationURI);
    }

    function selectWinner(uint256 bountyId, address winner) external existingBounty(bountyId) {
        Bounty storage bounty = _bounties[bountyId];
        if (msg.sender != bounty.creator) revert NotCreator();
        if (bounty.status != BountyStatus.Open) revert BountyNotOpen();
        if (winner == address(0)) revert InvalidAddress();
        if (bounty.winner != address(0)) revert WinnerAlreadySelected();
        if (!hasApplied[bountyId][winner]) revert InvalidAddress();

        bounty.winner = winner;
        bounty.status = BountyStatus.InProgress;
        _trackParticipant(winner);

        emit WinnerSelected(bountyId, winner);
    }

    function submitWork(uint256 bountyId, string calldata submissionURI) external existingBounty(bountyId) {
        Bounty storage bounty = _bounties[bountyId];
        if (bounty.status != BountyStatus.InProgress) revert BountyNotInProgress();
        if (msg.sender != bounty.winner) revert NotWinner();
        if (bytes(submissionURI).length == 0) revert EmptyURI();

        _submissions[bountyId] = Submission({
            submissionURI: submissionURI,
            timestamp: block.timestamp
        });
        bounty.status = BountyStatus.UnderReview;

        emit SubmissionCreated(bountyId, msg.sender, submissionURI);
    }

    function releaseReward(uint256 bountyId) external nonReentrant existingBounty(bountyId) {
        Bounty storage bounty = _bounties[bountyId];
        if (msg.sender != bounty.creator) revert NotCreator();
        if (bounty.status != BountyStatus.UnderReview) revert BountyNotUnderReview();
        address winner = bounty.winner;
        if (winner == address(0)) revert InvalidAddress();

        bounty.status = BountyStatus.Completed;
        reputation[winner].completedJobs += 1;
        reputation[winner].earnedAmount += bounty.reward;
        usdc.safeTransfer(winner, bounty.reward);

        emit RewardReleased(bountyId, winner, bounty.reward);
    }

    function cancelBounty(uint256 bountyId) external nonReentrant existingBounty(bountyId) {
        Bounty storage bounty = _bounties[bountyId];
        if (msg.sender != bounty.creator) revert NotCreator();
        if (bounty.status != BountyStatus.Open) revert BountyNotOpen();
        if (bounty.winner != address(0)) revert WinnerAlreadySelected();

        bounty.status = BountyStatus.Cancelled;
        usdc.safeTransfer(bounty.creator, bounty.reward);

        emit BountyCancelled(bountyId, msg.sender);
    }

    function getBounty(uint256 bountyId) external view existingBounty(bountyId) returns (Bounty memory) {
        return _bounties[bountyId];
    }

    function getBounties(uint256 offset, uint256 limit) external view returns (Bounty[] memory items) {
        uint256 total = nextBountyId - 1;
        if (offset >= total || limit == 0) return new Bounty[](0);

        uint256 end = offset + limit;
        if (end > total) end = total;
        items = new Bounty[](end - offset);

        for (uint256 i = offset; i < end; i++) {
            items[i - offset] = _bounties[i + 1];
        }
    }

    function getApplications(uint256 bountyId) external view existingBounty(bountyId) returns (Application[] memory) {
        return _applications[bountyId];
    }

    function getSubmission(uint256 bountyId) external view existingBounty(bountyId) returns (Submission memory) {
        return _submissions[bountyId];
    }

    function participantCount() external view returns (uint256) {
        return _participants.length;
    }

    function getParticipants(uint256 offset, uint256 limit) external view returns (address[] memory items) {
        uint256 total = _participants.length;
        if (offset >= total || limit == 0) return new address[](0);

        uint256 end = offset + limit;
        if (end > total) end = total;
        items = new address[](end - offset);

        for (uint256 i = offset; i < end; i++) {
            items[i - offset] = _participants[i];
        }
    }

    function _trackParticipant(address participant) private {
        if (!_seenParticipant[participant]) {
            _seenParticipant[participant] = true;
            _participants.push(participant);
        }
    }
}
