import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wallet, CheckCircle2, Shield, ArrowUpRight, Copy, X } from 'lucide-react';
import { CURRENT_USER } from '../mockData';
import { useAccount, useBalance, useDisconnect } from 'wagmi';
import { useConnectModal } from '@rainbow-me/rainbowkit';
import { contractAddresses } from '../../lib/web3/chains';
import { shortAddress } from '../../lib/web3/mappers';

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  isConnected: boolean;
  onConnect: (walletName: string) => void;
  onDisconnect: () => void;
}

export const WalletModal: React.FC<WalletModalProps> = ({
  isOpen,
  onClose,
  isConnected,
  onConnect,
  onDisconnect,
}) => {
  const { address } = useAccount();
  const { disconnect } = useDisconnect();
  const { openConnectModal } = useConnectModal();
  const { data: usdcBalance } = useBalance({
    address,
    token: contractAddresses.usdc || undefined,
    query: { enabled: Boolean(address && contractAddresses.usdc) },
  });
  const wallets = [
    { name: 'MetaMask', icon: '🦊', popular: true },
    { name: 'Rabby Wallet', icon: '🐰', popular: true },
    { name: 'Coinbase Wallet', icon: '🔵', popular: false },
    { name: 'WalletConnect', icon: '⚡', popular: false },
    { name: 'Phantom', icon: '👻', popular: false },
  ];

  const [copied, setCopied] = React.useState(false);

  const copyAddress = () => {
    navigator.clipboard.writeText(address ?? '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative w-full max-w-md rounded-3xl border border-white/10 bg-[#10131A] p-6 shadow-2xl z-10 overflow-hidden"
          >
            {/* Top Glow */}
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#2775CA]/10 border border-[#2775CA]/30 flex items-center justify-center text-[#2775CA]">
                  <Wallet className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-white tracking-tight">
                  {isConnected ? 'Connected Wallet' : 'Connect Web3 Wallet'}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isConnected ? (
              <div className="py-6 flex flex-col items-center text-center">
                <div className="relative mb-4">
                  <img
                    src={CURRENT_USER.avatar}
                    alt={CURRENT_USER.name}
                    className="w-20 h-20 rounded-full border-2 border-blue-500 object-cover p-1 bg-[#141822]"
                  />
                  <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-emerald-500 border-2 border-[#10131A] flex items-center justify-center text-white text-xs">
                    ✓
                  </div>
                </div>

                <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20 mb-2">
                  Arc Tier • {CURRENT_USER.badge}
                </span>

                <h4 className="text-xl font-bold text-white tracking-tight">{CURRENT_USER.name}</h4>

                <div className="flex items-center gap-2 mt-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 font-mono text-sm text-gray-300">
                  <span>{address ? shortAddress(address) : CURRENT_USER.address}</span>
                  <button onClick={copyAddress} className="text-gray-400 hover:text-white transition-colors">
                    {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 w-full mt-6 bg-[#141822]/60 p-4 rounded-2xl border border-white/5">
                  <div className="text-left">
                    <div className="text-xs text-gray-400 mb-1">USDC Balance</div>
                    <div className="text-lg font-bold font-mono text-[#2775CA]">{usdcBalance ? Number(usdcBalance.formatted).toLocaleString() : '0.00'} USDC</div>
                  </div>
                  <div className="text-left border-l border-white/10 pl-3">
                    <div className="text-xs text-gray-400 mb-1">Reputation Score</div>
                    <div className="text-lg font-bold font-mono text-emerald-400">{CURRENT_USER.reputationScore} / 100</div>
                  </div>
                </div>

                <div className="flex gap-3 w-full mt-6">
                  <button
                    onClick={() => {
                      disconnect();
                      onDisconnect();
                      onClose();
                    }}
                    className="flex-1 py-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 font-medium text-sm transition-all"
                  >
                    Disconnect
                  </button>
                  <button
                    onClick={onClose}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-medium text-sm transition-all shadow-lg shadow-blue-500/25"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <div className="py-4">
                <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                  By connecting your wallet, you agree to Arc Earn Terms of Service and escrow settlement rules.
                </p>

                <div className="space-y-2.5">
                  {wallets.map((wallet) => (
                    <button
                      key={wallet.name}
                      onClick={() => {
                        onConnect(wallet.name);
                        openConnectModal?.();
                        onClose();
                      }}
                      className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-blue-500/30 transition-all group active:scale-[0.99]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{wallet.icon}</span>
                        <span className="font-medium text-white group-hover:text-blue-400 transition-colors">
                          {wallet.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        {wallet.popular && (
                          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20">
                            Popular
                          </span>
                        )}
                        <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-blue-400 transition-colors" />
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-center gap-2 text-xs text-gray-500">
                  <Shield className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Instant non-custodial settlement powered by USDC</span>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
