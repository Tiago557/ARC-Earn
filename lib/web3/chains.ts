import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { http } from 'wagmi';
import { defineChain } from 'viem';

const envChainId = Number(import.meta.env.NEXT_PUBLIC_CHAIN_ID || import.meta.env.VITE_CHAIN_ID || 0);
const envRpcUrl = import.meta.env.NEXT_PUBLIC_RPC_URL || import.meta.env.VITE_RPC_URL;

const arcTestnetRpcUrl = envRpcUrl || 'https://rpc.testnet.arc.network';

export const arcTestnet = defineChain({
  id: Number(import.meta.env.NEXT_PUBLIC_ARC_TESTNET_CHAIN_ID || envChainId || 5042002),
  name: 'Arc Testnet',
  nativeCurrency: { name: 'USDC', symbol: 'USDC', decimals: 18 },
  rpcUrls: {
    default: { http: [arcTestnetRpcUrl] },
  },
  blockExplorers: {
    default: { name: 'ArcScan Testnet', url: 'https://testnet.arcscan.app' },
  },
});

export const activeChain = arcTestnet;

export const wagmiConfig = getDefaultConfig({
  appName: 'Arc Earn',
  projectId: import.meta.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'arc-earn-demo',
  chains: [activeChain],
  transports: {
    [activeChain.id]: http(arcTestnetRpcUrl),
  },
  ssr: false,
});

export const contractAddresses = {
  arcEarn: (import.meta.env.NEXT_PUBLIC_BOUNTY_CONTRACT || import.meta.env.VITE_BOUNTY_CONTRACT || '') as `0x${string}`,
  usdc: (import.meta.env.NEXT_PUBLIC_USDC || import.meta.env.VITE_USDC || '') as `0x${string}`,
};

export const isContractsConfigured = Boolean(contractAddresses.arcEarn && contractAddresses.usdc);
