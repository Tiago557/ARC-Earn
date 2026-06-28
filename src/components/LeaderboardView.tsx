import React, { useState } from 'react';
import { MOCK_LEADERBOARD } from '../mockData';
import { motion } from 'motion/react';
import { ArrowUpRight, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { PageView } from '../types';
import { useLeaderboard } from '../../hooks/useArcEarn';

interface LeaderboardViewProps {
  onNavigate: (view: PageView) => void;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({ onNavigate }) => {
  const [tab, setTab] = useState<'earners' | 'creators' | 'reputation' | 'payouts'>('earners');
  const { data: leaderboard = MOCK_LEADERBOARD } = useLeaderboard();

  const getRankBadge = (rank: number) => {
    if (rank === 1) return <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-400 to-yellow-200 text-black flex items-center justify-center font-black text-base shadow-[0_0_20px_rgba(251,191,36,0.6)]">🥇 1</div>;
    if (rank === 2) return <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-slate-300 to-gray-100 text-black flex items-center justify-center font-black text-base shadow-[0_0_20px_rgba(203,213,225,0.5)]">🥈 2</div>;
    if (rank === 3) return <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-700 to-amber-500 text-white flex items-center justify-center font-black text-base shadow-[0_0_20px_rgba(180,83,9,0.5)]">🥉 3</div>;
    return <div className="w-9 h-9 rounded-xl bg-[#141822] text-gray-400 font-mono font-bold flex items-center justify-center border border-white/5">{rank}</div>;
  };

  const getMovementIcon = (movement: string) => {
    if (movement === 'up') return <span className="flex items-center text-xs text-emerald-400 font-mono"><TrendingUp className="w-3.5 h-3.5 mr-0.5" />+1</span>;
    if (movement === 'down') return <span className="flex items-center text-xs text-red-400 font-mono"><TrendingDown className="w-3.5 h-3.5 mr-0.5" />-1</span>;
    return <span className="flex items-center text-xs text-gray-500 font-mono"><Minus className="w-3.5 h-3.5" /></span>;
  };

  // Sort based on tab
  const sortedUsers = [...leaderboard].sort((a, b) => {
    if (tab === 'earners') return b.totalEarnedUSDC - a.totalEarnedUSDC;
    if (tab === 'creators') return b.bountiesCreated - a.bountiesCreated;
    if (tab === 'reputation') return b.reputationScore - a.reputationScore;
    return b.completedTasks - a.completedTasks;
  });

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen space-y-10">
      
      {/* Title */}
      <div className="pb-8 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-amber-400 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/30">
            Guaranteed Settlement Rankings
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mt-3">
            Global Leaderboard
          </h1>
          <p className="text-gray-400 text-base mt-2 max-w-2xl">
            Top earners and bounty creators ranked strictly by verified on-chain escrow volume and delivery reliability scores.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex flex-wrap items-center gap-1.5 bg-[#10131A] p-1.5 rounded-2xl border border-white/10 font-mono text-xs">
          {[
            { id: 'earners', label: 'Top Earners' },
            { id: 'creators', label: 'Top Creators' },
            { id: 'reputation', label: 'High Reputation' },
            { id: 'payouts', label: 'Task Velocity' }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id as any)}
              className={`px-4 py-2.5 rounded-xl transition-all ${
                tab === t.id
                  ? 'bg-gradient-to-r from-[#2775CA] to-blue-500 text-white font-bold shadow-md'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* PODIUM TOP 3 CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        {sortedUsers.slice(0, 3).map((user, idx) => {
          const podiumOrder = idx === 0 ? 'md:order-2 md:-translate-y-4 border-amber-500/50 bg-gradient-to-b from-amber-500/10 via-[#10131A] to-[#0A0B0F]' : idx === 1 ? 'md:order-1 border-slate-400/40' : 'md:order-3 border-amber-800/40';
          return (
            <motion.div
              key={user.address}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`rounded-3xl bg-[#10131A] border p-7 shadow-2xl relative flex flex-col justify-between overflow-hidden ${podiumOrder}`}
            >
              {idx === 0 && <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/20 rounded-full blur-2xl pointer-events-none" />}

              <div>
                <div className="flex items-center justify-between mb-6">
                  {getRankBadge(idx + 1)}
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300">
                    {user.badge}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <img src={user.avatar} alt="" className="w-14 h-14 rounded-2xl object-cover border-2 border-blue-400" />
                  <div className="overflow-hidden">
                    <h3 className="text-lg font-bold text-white truncate">{user.name}</h3>
                    <div className="text-xs font-mono text-gray-400 truncate">{user.address}</div>
                  </div>
                </div>

                <p className="text-xs text-gray-400 mt-4 line-clamp-2 leading-relaxed">
                  {user.bio}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono text-gray-400 uppercase">
                    {tab === 'earners' ? 'Total Volume' : tab === 'creators' ? 'Bounties Funded' : 'Economic Score'}
                  </div>
                  <div className="text-2xl font-black font-mono text-[#60A5FA]">
                    {tab === 'earners' && `$${user.totalEarnedUSDC.toLocaleString()}`}
                    {tab === 'creators' && `${user.bountiesCreated} Bounties`}
                    {tab === 'reputation' && `${user.reputationScore} / 100`}
                    {tab === 'payouts' && `${user.completedTasks} Tasks`}
                  </div>
                </div>

                <div className="text-right font-mono text-xs">
                  <div className="text-gray-500">Rep Score</div>
                  <div className="font-bold text-emerald-400 mt-0.5">{user.reputationScore} PTS</div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* FULL RANKINGS LIST */}
      <div className="rounded-3xl bg-[#10131A] border border-white/10 overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#141822]/40">
          <h3 className="font-bold text-white text-base">All Verified Contributors</h3>
          <span className="text-xs font-mono text-gray-400">Generated from contract reads</span>
        </div>

        <div className="divide-y divide-white/5">
          {sortedUsers.slice(3).map((u, i) => (
            <motion.div
              key={u.address}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => onNavigate('profile')}
              className="p-5 hover:bg-white/[0.03] transition-colors flex items-center justify-between gap-4 cursor-pointer group"
            >
              <div className="flex items-center gap-4 overflow-hidden">
                <span className="w-8 font-mono text-sm text-gray-500 font-bold text-center">#{i + 4}</span>
                <div className="relative">
                  <img src={u.avatar} alt="" className="w-10 h-10 rounded-full object-cover border border-white/10" />
                  <div className="absolute -bottom-1 -right-1 bg-[#10131A] p-0.5 rounded-full">
                    {getMovementIcon(u.rankMovement)}
                  </div>
                </div>

                <div className="overflow-hidden">
                  <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors truncate">
                    {u.name}
                  </div>
                  <div className="text-xs font-mono text-gray-500">{u.address} • {u.badge}</div>
                </div>
              </div>

              <div className="flex items-center gap-8 shrink-0 font-mono text-right">
                <div className="hidden sm:block">
                  <div className="text-[10px] text-gray-500">Reputation</div>
                  <div className="text-xs font-bold text-emerald-400">{u.reputationScore} PTS</div>
                </div>

                <div>
                  <div className="text-[10px] text-gray-500">Total Yield</div>
                  <div className="text-base font-bold text-[#60A5FA]">${u.totalEarnedUSDC.toLocaleString()}</div>
                </div>

                <ArrowUpRight className="w-4 h-4 text-gray-600 group-hover:text-blue-400 transition-colors hidden md:block" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
};
