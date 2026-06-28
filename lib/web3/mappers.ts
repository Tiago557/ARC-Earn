import { formatUnits } from 'viem';
import { Bounty, BountyStatus, Category, Difficulty, UserProfile } from '../../src/types';
import { fetchJsonFromURI, type ArcEarnMetadata } from './ipfs';

const statusLabels: BountyStatus[] = ['Open', 'In Progress', 'Under Review', 'Completed', 'Completed'];

const defaultAvatar = 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=150&auto=format&fit=crop&q=80';

function asCategory(value?: string): Category {
  const categories: Category[] = ['Design', 'Development', 'Content & Copy', 'Research & AI', 'Marketing', 'Audit'];
  return categories.includes(value as Category) ? (value as Category) : 'Development';
}

function asDifficulty(value?: string): Difficulty {
  const difficulties: Difficulty[] = ['Beginner', 'Intermediate', 'Expert'];
  return difficulties.includes(value as Difficulty) ? (value as Difficulty) : 'Intermediate';
}

export function shortAddress(address: string) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function deadlineLabel(deadline: bigint) {
  const date = new Date(Number(deadline) * 1000);
  return date.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' });
}

function timeRemaining(deadline: bigint) {
  const diffMs = Number(deadline) * 1000 - Date.now();
  if (diffMs <= 0) return 'Expired';
  const days = Math.ceil(diffMs / 86_400_000);
  return `${days} day${days === 1 ? '' : 's'} left`;
}

type ChainBounty = {
  id: bigint;
  creator: `0x${string}`;
  reward: bigint;
  deadline: bigint;
  status: number;
  metadataURI: string;
  winner: `0x${string}`;
};

export async function mapChainBounty(bounty: ChainBounty, applicantsCount = 0): Promise<Bounty> {
  let metadata: Partial<ArcEarnMetadata> = {};
  try {
    metadata = await fetchJsonFromURI<ArcEarnMetadata>(bounty.metadataURI);
  } catch {
    metadata = {};
  }

  return {
    id: bounty.id.toString(),
    title: metadata.title || `Arc Earn Bounty #${bounty.id}`,
    description: metadata.description || 'Metadata is unavailable from the configured IPFS gateway.',
    rewardUSDC: Number(formatUnits(bounty.reward, 6)),
    category: asCategory(metadata.category),
    creatorName: shortAddress(bounty.creator),
    creatorAvatar: defaultAvatar,
    creatorAddress: shortAddress(bounty.creator),
    creatorAddressFull: bounty.creator,
    difficulty: asDifficulty(metadata.difficulty),
    timeRemaining: timeRemaining(bounty.deadline),
    deadline: deadlineLabel(bounty.deadline),
    deadlineTimestamp: Number(bounty.deadline),
    applicantsCount,
    status: statusLabels[bounty.status] ?? 'Open',
    tags: metadata.tags?.length ? metadata.tags : ['Arc', 'USDC'],
    createdDate: metadata.createdAt ? new Date(metadata.createdAt).toLocaleDateString() : 'On-chain',
    requirements: metadata.requirements?.length ? metadata.requirements : ['Deliver work matching the bounty brief'],
    winner: bounty.winner,
    metadataURI: bounty.metadataURI,
  };
}

export function profileFromReputation(
  address: `0x${string}`,
  reputation: readonly [bigint, bigint, bigint],
  rank: number,
): UserProfile {
  const completedTasks = Number(reputation[0]);
  const bountiesCreated = Number(reputation[1]);
  const earned = Number(formatUnits(reputation[2], 6));
  const reputationScore = Math.min(100, completedTasks * 10 + Math.floor(earned / 100) + Math.min(20, completedTasks * 2));

  return {
    address: shortAddress(address),
    name: shortAddress(address),
    avatar: defaultAvatar,
    reputationScore,
    bio: 'Arc Earn participant with reputation computed from on-chain escrow history.',
    totalEarnedUSDC: earned,
    completedTasks,
    successRate: completedTasks > 0 ? 100 : 0,
    bountiesCreated,
    rank,
    badge: reputationScore >= 90 ? 'Master Earner' : reputationScore >= 50 ? 'Verified Earner' : 'New Earner',
    rankMovement: 'same',
  };
}
