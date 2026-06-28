import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { network } from "hardhat";
import { parseUnits } from "viem";
import { arcEarnAbi } from "../lib/web3/abi.js";

async function deployFixture() {
  const connection = await network.create();
  const { viem, networkHelpers } = connection;
  const publicClient = await viem.getPublicClient();
  const [creator, applicant, other] = await viem.getWalletClients();

  const usdc = (await viem.deployContract("MockUSDC")) as any;
  const arcEarn = (await viem.deployContract("ArcEarn", [usdc.address])) as any;

  return { publicClient, networkHelpers, creator, applicant, other, usdc, arcEarn };
}

describe("ArcEarn", () => {
  test("creates, applies, selects winner, submits, releases, and updates reputation", async () => {
    const { publicClient, networkHelpers, creator, applicant, usdc, arcEarn } = await deployFixture();
    const reward = parseUnits("250", 6);
    const deadline = BigInt((await networkHelpers.time.latest()) + 86_400);

    await usdc.write.mint([creator.account.address, reward]);
    await usdc.write.approve([arcEarn.address, reward], { account: creator.account });

    await arcEarn.write.createBounty([reward, deadline, "ipfs://bounty"], { account: creator.account });

    const bounty = await arcEarn.read.getBounty([1n]);
    assert.equal(bounty.creator.toLowerCase(), creator.account.address.toLowerCase());
    assert.equal(bounty.reward, reward);
    assert.equal(bounty.status, 0);

    const applyHash = await applicant.writeContract({
      address: arcEarn.address,
      abi: arcEarnAbi,
      functionName: "apply",
      args: [1n, "ipfs://application"],
    } as any);
    await publicClient.waitForTransactionReceipt({ hash: applyHash });

    const applications = await arcEarn.read.getApplications([1n]);
    assert.equal(applications.length, 1);
    assert.equal(applications[0].applicant.toLowerCase(), applicant.account.address.toLowerCase());

    await arcEarn.write.selectWinner([1n, applicant.account.address], { account: creator.account });
    const selected = await arcEarn.read.getBounty([1n]);
    assert.equal(selected.status, 1);
    assert.equal(selected.winner.toLowerCase(), applicant.account.address.toLowerCase());

    await arcEarn.write.submitWork([1n, "ipfs://submission"], { account: applicant.account });
    const submitted = await arcEarn.read.getSubmission([1n]);
    assert.equal(submitted.submissionURI, "ipfs://submission");

    await arcEarn.write.releaseReward([1n], { account: creator.account });
    const completed = await arcEarn.read.getBounty([1n]);
    assert.equal(completed.status, 3);
    assert.equal(await usdc.read.balanceOf([applicant.account.address]), reward);

    const creatorRep = await arcEarn.read.reputation([creator.account.address]);
    const applicantRep = await arcEarn.read.reputation([applicant.account.address]);
    assert.equal(creatorRep[1], 1n);
    assert.equal(applicantRep[0], 1n);
    assert.equal(applicantRep[2], reward);
  });

  test("cancels an open bounty and returns escrow", async () => {
    const { networkHelpers, creator, usdc, arcEarn } = await deployFixture();
    const reward = parseUnits("100", 6);
    const deadline = BigInt((await networkHelpers.time.latest()) + 86_400);

    await usdc.write.mint([creator.account.address, reward]);
    await usdc.write.approve([arcEarn.address, reward], { account: creator.account });
    await arcEarn.write.createBounty([reward, deadline, "ipfs://cancel"], { account: creator.account });

    assert.equal(await usdc.read.balanceOf([arcEarn.address]), reward);

    await arcEarn.write.cancelBounty([1n], { account: creator.account });

    const bounty = await arcEarn.read.getBounty([1n]);
    assert.equal(bounty.status, 4);
    assert.equal(await usdc.read.balanceOf([creator.account.address]), reward);
    assert.equal(await usdc.read.balanceOf([arcEarn.address]), 0n);
  });
});
