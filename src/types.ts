export type PageView = 
  | 'home' 
  | 'explore' 
  | 'create' 
  | 'leaderboard' 
  | 'reputation' 
  | 'dashboard' 
  | 'profile' 
  | 'bounty-details' 
  | 'docs';

export type Category = 'All' | 'Design' | 'Development' | 'Content & Copy' | 'Research & AI' | 'Marketing' | 'Audit';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Expert';

export type BountyStatus = 'Open' | 'In Progress' | 'Under Review' | 'Completed';

export interface Bounty {
  id: string;
  title: string;
  description: string;
  rewardUSDC: number;
  category: Category;
  creatorName: string;
  creatorAvatar: string;
  creatorAddress: string;
  difficulty: Difficulty;
  timeRemaining: string;
  deadline: string;
  applicantsCount: number;
  status: BountyStatus;
  tags: string[];
  createdDate: string;
  requirements: string[];
  creatorAddressFull?: `0x${string}`;
  deadlineTimestamp?: number;
  winner?: `0x${string}`;
  metadataURI?: string;
}

export interface UserProfile {
  address: string;
  name: string;
  role?: string;
  avatar: string;
  reputationScore: number;
  bio: string;
  totalEarnedUSDC: number;
  completedTasks: number;
  successRate: number;
  bountiesCreated: number;
  rank: number;
  badge: string;
  rankMovement: 'up' | 'down' | 'same';
}

export interface PayoutRecord {
  id: string;
  taskTitle: string;
  earnerName: string;
  earnerAvatar: string;
  amountUSDC: number;
  timestamp: string;
  txHash: string;
}

export interface ActivityRecord {
  id: string;
  type: 'bounty_created' | 'application_submitted' | 'reward_claimed' | 'reputation_up';
  title: string;
  user: string;
  amount?: number;
  time: string;
}
