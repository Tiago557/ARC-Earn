import { useMemo } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { parseUnits, zeroAddress, type Address } from 'viem';
import {
  useAccount,
  usePublicClient,
  useReadContract,
  useWaitForTransactionReceipt,
  useWriteContract,
} from 'wagmi';
import { arcEarnAbi, erc20Abi } from '../lib/web3/abi';
import { contractAddresses, isContractsConfigured } from '../lib/web3/chains';
import { uploadToIPFS } from '../lib/web3/ipfs';
import { mapChainBounty, profileFromReputation } from '../lib/web3/mappers';
import { MOCK_BOUNTIES, MOCK_LEADERBOARD } from '../src/mockData';

export interface CreateBountyInput {
  title: string;
  description: string;
  rewardUSDC: number;
  deadline: string;
  category: string;
  difficulty: string;
  requirements: string[];
  tags: string[];
}

export function useBounties() {
  const publicClient = usePublicClient();

  return useQuery({
    queryKey: ['bounties', contractAddresses.arcEarn],
    enabled: Boolean(publicClient && isContractsConfigured),
    staleTime: 20_000,
    queryFn: async () => {
      const readContract = publicClient!.readContract as any;
      const nextId = await readContract({
        address: contractAddresses.arcEarn,
        abi: arcEarnAbi,
        functionName: 'nextBountyId',
      }) as bigint;
      const total = Number(nextId - 1n);
      if (total === 0) return [];

      const rows = await readContract({
        address: contractAddresses.arcEarn,
        abi: arcEarnAbi,
        functionName: 'getBounties',
        args: [0n, BigInt(total)],
      }) as any[];

      const applicantCounts = await Promise.all(rows.map(async (row) => {
        const applications = await readContract({
          address: contractAddresses.arcEarn,
          abi: arcEarnAbi,
          functionName: 'getApplications',
          args: [row.id],
        }) as any[];
        return applications.length;
      }));

      const mapped = await Promise.all(rows.map((row, index) => mapChainBounty(row, applicantCounts[index])));
      return mapped.reverse();
    },
    placeholderData: MOCK_BOUNTIES,
  });
}

export function useBounty(bountyId?: string) {
  const { data: bounties } = useBounties();
  return useMemo(() => bounties?.find((bounty) => bounty.id === bountyId), [bounties, bountyId]);
}

export function useCreateBounty() {
  const queryClient = useQueryClient();
  const publicClient = usePublicClient();
  const { address } = useAccount();
  const { writeContractAsync } = useWriteContract();

  return useMutation({
    mutationFn: async (input: CreateBountyInput) => {
      if (!address) throw new Error('Connect wallet first');
      if (!isContractsConfigured) throw new Error('Contract addresses are not configured');
      if (!publicClient) throw new Error('Wallet RPC client unavailable');

      const reward = parseUnits(String(input.rewardUSDC), 6);
      const deadline = BigInt(Math.floor(new Date(input.deadline).getTime() / 1000));
      if (deadline <= BigInt(Math.floor(Date.now() / 1000))) throw new Error('Deadline must be in the future');

      const metadataURI = await uploadToIPFS({
        title: input.title,
        description: input.description,
        requirements: input.requirements,
        category: input.category,
        difficulty: input.difficulty,
        tags: input.tags,
        createdAt: Date.now(),
      });

      const readContract = publicClient.readContract as any;
      const allowance = await readContract({
        address: contractAddresses.usdc,
        abi: erc20Abi,
        functionName: 'allowance',
        args: [address, contractAddresses.arcEarn],
      }) as bigint;

      if (allowance < reward) {
        const approvalHash = await writeContractAsync({
          address: contractAddresses.usdc,
          abi: erc20Abi,
          functionName: 'approve',
          args: [contractAddresses.arcEarn, reward],
        } as any);
        await publicClient.waitForTransactionReceipt({ hash: approvalHash });
      }

      const hash = await writeContractAsync({
        address: contractAddresses.arcEarn,
        abi: arcEarnAbi,
        functionName: 'createBounty',
        args: [reward, deadline, metadataURI],
      } as any);
      await publicClient.waitForTransactionReceipt({ hash });
      return hash;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bounties'] });
      queryClient.invalidateQueries({ queryKey: ['leaderboard'] });
      queryClient.invalidateQueries({ queryKey: ['reputation'] });
    },
  });
}

export function useApply() {
  const queryClient = useQueryClient();
  const publicClient = usePublicClient();
  const { writeContractAsync } = useWriteContract();

  return useMutation({
    mutationFn: async ({ bountyId, message, portfolio }: { bountyId: string; message: string; portfolio?: string }) => {
      if (!isContractsConfigured) throw new Error('Contract addresses are not configured');
      if (!publicClient) throw new Error('Wallet RPC client unavailable');
      const applicationURI = await uploadToIPFS({ message, portfolio: portfolio ?? '', createdAt: Date.now() });
      const hash = await writeContractAsync({
        address: contractAddresses.arcEarn,
        abi: arcEarnAbi,
        functionName: 'apply',
        args: [BigInt(bountyId), applicationURI],
      } as any);
      await publicClient.waitForTransactionReceipt({ hash });
      return hash;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['bounties'] }),
  });
}

export function useApplications(bountyId?: string) {
  const publicClient = usePublicClient();

  return useQuery({
    queryKey: ['applications', contractAddresses.arcEarn, bountyId],
    enabled: Boolean(publicClient && isContractsConfigured && bountyId),
    queryFn: async () => {
      const rows = await (publicClient!.readContract as any)({
        address: contractAddresses.arcEarn,
        abi: arcEarnAbi,
        functionName: 'getApplications',
        args: [BigInt(bountyId!)],
      }) as any[];
      return rows as readonly { applicant: Address; applicationURI: string; timestamp: bigint }[];
    },
  });
}

export function useSelectWinner() {
  const queryClient = useQueryClient();
  const publicClient = usePublicClient();
  const { writeContractAsync } = useWriteContract();

  return useMutation({
    mutationFn: async ({ bountyId, winner }: { bountyId: string; winner: Address }) => {
      if (!publicClient) throw new Error('Wallet RPC client unavailable');
      const hash = await writeContractAsync({
        address: contractAddresses.arcEarn,
        abi: arcEarnAbi,
        functionName: 'selectWinner',
        args: [BigInt(bountyId), winner],
      } as any);
      await publicClient.waitForTransactionReceipt({ hash });
      return hash;
    },
    onSuccess: (_, input) => {
      queryClient.invalidateQueries({ queryKey: ['bounties'] });
      queryClient.invalidateQueries({ queryKey: ['applications', contractAddresses.arcEarn, input.bountyId] });
    },
  });
}

export function useSubmitWork() {
  const publicClient = usePublicClient();
  const { writeContractAsync } = useWriteContract();

  return useMutation({
    mutationFn: async ({ bountyId, deliverable }: { bountyId: string; deliverable: string }) => {
      if (!publicClient) throw new Error('Wallet RPC client unavailable');
      const submissionURI = await uploadToIPFS({ deliverable, createdAt: Date.now() });
      const hash = await writeContractAsync({
        address: contractAddresses.arcEarn,
        abi: arcEarnAbi,
        functionName: 'submitWork',
        args: [BigInt(bountyId), submissionURI],
      } as any);
      await publicClient.waitForTransactionReceipt({ hash });
      return hash;
    },
  });
}

export function useReleaseReward() {
  const queryClient = useQueryClient();
  const publicClient = usePublicClient();
  const { writeContractAsync } = useWriteContract();

  return useMutation({
    mutationFn: async (bountyId: string) => {
      if (!publicClient) throw new Error('Wallet RPC client unavailable');
      const hash = await writeContractAsync({
        address: contractAddresses.arcEarn,
        abi: arcEarnAbi,
        functionName: 'releaseReward',
        args: [BigInt(bountyId)],
      } as any);
      await publicClient.waitForTransactionReceipt({ hash });
      return hash;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bounties'] });
      queryClient.invalidateQueries({ queryKey: ['leaderboard'] });
      queryClient.invalidateQueries({ queryKey: ['reputation'] });
    },
  });
}

export function useReputation(target?: Address) {
  const { address } = useAccount();
  const account = target ?? address;
  const result = useReadContract({
    address: contractAddresses.arcEarn,
    abi: arcEarnAbi,
    functionName: 'reputation',
    args: [account ?? zeroAddress],
    query: {
      enabled: Boolean(account && isContractsConfigured),
    },
  });

  return {
    ...result,
    profile: account && result.data ? profileFromReputation(account, result.data, 1) : undefined,
  };
}

export function useLeaderboard() {
  const publicClient = usePublicClient();

  return useQuery({
    queryKey: ['leaderboard', contractAddresses.arcEarn],
    enabled: Boolean(publicClient && isContractsConfigured),
    staleTime: 30_000,
    queryFn: async () => {
      const readContract = publicClient!.readContract as any;
      const count = await readContract({
        address: contractAddresses.arcEarn,
        abi: arcEarnAbi,
        functionName: 'participantCount',
      }) as bigint;
      if (count === 0n) return [];

      const participants = await readContract({
        address: contractAddresses.arcEarn,
        abi: arcEarnAbi,
        functionName: 'getParticipants',
        args: [0n, count],
      }) as Address[];

      const reputations = await Promise.all(participants.map((participant) => (
        readContract({
          address: contractAddresses.arcEarn,
          abi: arcEarnAbi,
          functionName: 'reputation',
          args: [participant],
        }) as Promise<readonly [bigint, bigint, bigint]>
      )));

      return participants
        .map((participant, index) => profileFromReputation(participant, reputations[index], index + 1))
        .sort((a, b) => b.reputationScore - a.reputationScore)
        .map((profile, index) => ({ ...profile, rank: index + 1 }));
    },
    placeholderData: MOCK_LEADERBOARD,
  });
}
