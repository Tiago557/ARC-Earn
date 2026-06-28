import React from 'react';
import { CURRENT_USER, MOCK_PAYOUTS, MOCK_ACTIVITY } from '../mockData';
import { motion } from 'motion/react';
import { Wallet, Award, Zap, ArrowUpRight, Briefcase } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';
import { PageView } from '../types';
import { useAccount } from 'wagmi';
import { useReputation } from '../../hooks/useArcEarn';
import { shortAddress } from '../../lib/web3/mappers';

interface UserProfileViewProps {
  onNavigate: (view: PageView) => void;
}

export const UserProfileView: React.FC<UserProfileViewProps> = ({ onNavigate }) => {
  const { address } = useAccount();
  const { profile } = useReputation();
  const user = profile ?? CURRENT_USER;
  const displayAddress = address ? shortAddress(address) : CURRENT_USER.address;

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen space-y-12">
      
      {/* HEADER PROFILE HERO */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-3xl bg-[#10131A] border border-white/10 p-8 sm:p-10 shadow-2xl overflow-hidden"
      >
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-gradient-to-br from-blue-600/20 via-purple-600/10 to-transparent rounded-full blur-[120px] pointer-events-none" />

        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
          <div className="relative shrink-0">
            <div className="w-28 sm:w-36 h-28 sm:h-36 rounded-3xl p-1 bg-gradient-to-tr from-[#2775CA] via-blue-500 to-purple-600 shadow-[0_0_40px_rgba(59,130,246,0.35)]">
              <img
                src={CURRENT_USER.avatar}
                alt={user.name}
                className="w-full h-full rounded-[22px] object-cover bg-[#0A0B0F]"
              />
            </div>
            <div className="absolute -bottom-3 -right-3 px-3 py-1 rounded-xl bg-emerald-500 border-4 border-[#10131A] text-white text-xs font-mono font-bold flex items-center gap-1 shadow-lg">
              ✓ Verified
            </div>
          </div>

          <div className="flex-1 text-center md:text-left space-y-4">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30 font-bold">
                Arc Earn Contributor
              </span>
              <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/30">
                Rank #{user.rank} Global
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              {address ? 'Connected Wallet' : user.name}
            </h1>

            <div className="flex items-center justify-center md:justify-start gap-2 text-sm font-mono text-gray-400 bg-[#141822] w-fit px-4 py-1.5 rounded-xl border border-white/5 mx-auto md:mx-0">
              <Wallet className="w-4 h-4 text-[#60A5FA]" />
              <span>{displayAddress}</span>
            </div>

            <p className="text-gray-300 text-base max-w-3xl leading-relaxed">
              {user.bio}
            </p>
          </div>

          <div className="bg-[#141822]/80 border border-blue-500/30 p-6 rounded-3xl text-center md:text-right min-w-[200px] shadow-xl backdrop-blur-md">
            <div className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-1">Reputation Tier</div>
            <div className="text-4xl font-black font-mono text-emerald-400 tracking-tight flex items-center justify-center md:justify-end gap-1">
              <span>{user.reputationScore}</span>
              <span className="text-lg text-gray-500">/100</span>
            </div>
            <div className="text-xs font-bold text-blue-400 mt-2 bg-blue-500/10 px-3 py-1 rounded-lg border border-blue-500/20 inline-block">
              {user.badge}
            </div>
          </div>
        </div>

        {/* STATS ROW (requested ID h7kg3j) */}
        <div 
          id="h7kg3j"
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-10 mt-10 border-t border-white/10"
        >
          <div className="bg-[#141822]/50 p-6 rounded-2xl border border-white/5">
            <div className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-1">Total Earned</div>
            <div className="text-2xl sm:text-3xl font-black font-mono text-[#60A5FA]">
              <AnimatedCounter value={user.totalEarnedUSDC} prefix="$" duration={1500} />
              <span className="text-xs text-white bg-[#2775CA] px-1.5 py-0.5 rounded ml-1.5 font-sans">USDC</span>
            </div>
          </div>

          <div className="bg-[#141822]/50 p-6 rounded-2xl border border-white/5">
            <div className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-1">Completed Tasks</div>
            <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-400">
              <AnimatedCounter value={user.completedTasks} duration={1600} />
              <span className="text-xs text-gray-400 ml-1.5 font-normal">verified</span>
            </div>
          </div>

          <div className="bg-[#141822]/50 p-6 rounded-2xl border border-white/5">
            <div className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-1">Success Rate</div>
            <div className="text-2xl sm:text-3xl font-black font-mono text-purple-400">
              {user.successRate}%
            </div>
          </div>

          <div className="bg-[#141822]/50 p-6 rounded-2xl border border-white/5">
            <div className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-1">Bounties Created</div>
            <div className="text-2xl sm:text-3xl font-black font-mono text-blue-400">
              <AnimatedCounter value={user.bountiesCreated} duration={1400} />
              <span className="text-xs text-gray-400 ml-1.5 font-normal">funded</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* FEED & RECENT PAYOUTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 bg-[#10131A] rounded-3xl p-6 sm:p-8 border border-white/10 shadow-xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-emerald-400" />
              <span>Recent Non-Custodial Payouts</span>
            </h3>
            <span className="text-xs font-mono text-[#60A5FA]">Instant USDC</span>
          </div>

          <div className="space-y-3">
            {MOCK_PAYOUTS.slice(0, 6).map((pay) => (
              <div key={pay.id} className="p-4 rounded-2xl bg-[#141822] border border-white/5 hover:border-white/15 transition-all flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 overflow-hidden">
                  <img src={pay.earnerAvatar} alt="" className="w-10 h-10 rounded-full object-cover shrink-0 border border-white/20" />
                  <div className="overflow-hidden">
                    <div className="text-sm font-semibold text-white truncate">{pay.taskTitle}</div>
                    <div className="text-xs font-mono text-gray-400 mt-0.5">{pay.earnerName} • {pay.timestamp}</div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-base font-bold font-mono text-emerald-400">+{pay.amountUSDC} USDC</div>
                  <div className="text-[10px] font-mono text-gray-500 flex items-center justify-end gap-0.5">
                    <span>{pay.txHash}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-8">
          <div className="bg-[#10131A] rounded-3xl p-6 sm:p-8 border border-white/10 shadow-xl">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              <span>Unlocked Economic Achievements</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/15 to-[#141822] border border-amber-500/30 flex items-center gap-3">
                <span className="text-3xl">👑</span>
                <div>
                  <div className="text-sm font-bold text-white">Arc Grandmaster</div>
                  <div className="text-xs text-gray-400">Top 1% velocity</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-500/15 to-[#141822] border border-blue-500/30 flex items-center gap-3">
                <span className="text-3xl">⚡</span>
                <div>
                  <div className="text-sm font-bold text-white">Speed Demon</div>
                  <div className="text-xs text-gray-400">&lt; 12h avg delivery</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-500/15 to-[#141822] border border-purple-500/30 flex items-center gap-3">
                <span className="text-3xl">🛡️</span>
                <div>
                  <div className="text-sm font-bold text-white">Zero Rejection</div>
                  <div className="text-xs text-gray-400">28/28 verified</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500/15 to-[#141822] border border-emerald-500/30 flex items-center gap-3">
                <span className="text-3xl">💎</span>
                <div>
                  <div className="text-sm font-bold text-white">Escrow VIP</div>
                  <div className="text-xs text-gray-400">$10k+ volume</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#10131A] rounded-3xl p-6 sm:p-8 border border-white/10 shadow-xl space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-purple-400" />
              <span>Live Arc Earn Feed</span>
            </h3>

            <div className="space-y-4">
              {MOCK_ACTIVITY.slice(0, 5).map((act) => (
                <div key={act.id} className="flex items-start gap-3.5 text-sm">
                  <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 shrink-0 animate-ping" />
                  <div className="flex-1 bg-[#141822] p-3.5 rounded-xl border border-white/5">
                    <div className="font-medium text-gray-200">{act.title}</div>
                    <div className="text-xs font-mono text-gray-500 mt-1">{act.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
