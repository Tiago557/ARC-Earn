import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, CheckCircle2, TrendingUp, Clock, Activity, Award, ArrowUpRight } from 'lucide-react';
import { CURRENT_USER, REPUTATION_TIERS } from '../mockData';
import { PageView } from '../types';
import { useReputation } from '../../hooks/useArcEarn';

interface ReputationViewProps {
  onNavigate: (view: PageView) => void;
}

export const ReputationView: React.FC<ReputationViewProps> = ({ onNavigate }) => {
  const { profile } = useReputation();
  const user = profile ?? CURRENT_USER;
  const metrics = [
    { label: 'Tasks Completed', value: `${user.completedTasks} verified`, score: `+${user.completedTasks * 10} pts`, icon: CheckCircle2, color: 'text-emerald-400' },
    { label: 'USDC Earned', value: `$${user.totalEarnedUSDC.toLocaleString()} USDC`, score: `+${Math.floor(user.totalEarnedUSDC / 100)} pts`, icon: TrendingUp, color: 'text-blue-400' },
    { label: 'Created Bounties', value: `${user.bountiesCreated} funded`, score: 'Creator signal', icon: Clock, color: 'text-purple-400' },
    { label: 'Success Rate', value: `${user.successRate}%`, score: '+10 pts', icon: Award, color: 'text-amber-400' },
    { label: 'Reliability Index', value: 'On-chain escrow sync', score: user.badge, icon: Shield, color: 'text-cyan-400' }
  ];

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen space-y-12">
      
      {/* Page Title */}
      <div className="pb-8 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-purple-400 bg-purple-500/10 px-3.5 py-1.5 rounded-full border border-purple-500/30">
            On-Chain Economic Identity
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mt-3">
            Reputation Ledger
          </h1>
          <p className="text-gray-400 text-base mt-2 max-w-2xl">
            Arc Earn replaces traditional resumes with verifiable dollar velocity. Your reputation indexes automatically directly from escrow settlement proofs.
          </p>
        </div>

        <button
          onClick={() => onNavigate('explore')}
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2 self-start md:self-auto active:scale-95"
        >
          <span>Earn More Reputation</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      {/* LARGE SCORE DISPLAY HERO (containing requested prompt id="sgoqzw") */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* SCORE CARD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#141822] via-[#10131A] to-[#0A0B0F] p-8 sm:p-10 border border-purple-500/30 shadow-[0_0_60px_rgba(139,92,246,0.18)] relative overflow-hidden flex flex-col justify-between min-h-[380px]"
        >
          <div className="absolute -top-32 -left-32 w-80 h-80 bg-purple-500/20 rounded-full blur-[100px] pointer-events-none" />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 bg-purple-500/10 border border-purple-500/30 px-3 py-1 rounded-full text-purple-300 font-mono text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 animate-spin [animation-duration:8s]" />
              <span>ARC EARN SCORE</span>
            </div>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
              ● Live Index
            </span>
          </div>

          {/* Requested Prompt ID sgoqzw */}
          <div id="sgoqzw" className="my-8 text-center">
            <div className="text-sm font-mono tracking-widest uppercase text-gray-400 mb-2">
              Economic Score
            </div>
            <div className="text-7xl sm:text-8xl font-black font-mono text-white tracking-tighter bg-gradient-to-tr from-white via-purple-200 to-blue-300 bg-clip-text text-transparent drop-shadow-[0_10px_35px_rgba(139,92,246,0.4)]">
              {user.reputationScore}
            </div>
            <div className="text-xs font-mono text-purple-300 mt-3 font-semibold tracking-wider">
              {user.badge.toUpperCase()}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#0A0B0F]/80 border border-white/10 flex items-center justify-between font-mono text-xs">
            <span className="text-gray-400">Current Multiplier</span>
            <span className="font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              {user.completedTasks > 0 ? 'Verified Earner' : 'New Earner'}
            </span>
          </div>
        </motion.div>

        {/* METRICS BREAKDOWN LIST */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-lg font-bold text-white font-mono uppercase tracking-wider mb-2">
            Score Components & Verified Signals
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {metrics.map((m, idx) => {
              const Icon = m.icon;
              return (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  className="p-5 rounded-2xl bg-[#10131A] border border-white/10 hover:border-purple-500/30 transition-all flex items-start justify-between shadow-lg"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                      <Icon className={`w-5 h-5 ${m.color}`} />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-gray-400 uppercase tracking-wider">{m.label}</div>
                      <div className="text-lg font-bold text-white font-mono mt-0.5">{m.value}</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-lg border border-purple-500/20">
                    {m.score}
                  </span>
                </motion.div>
              );
            })}
          </div>

          {/* Clean Glass Chart Mock */}
          <div className="p-6 rounded-3xl bg-[#10131A] border border-white/10 shadow-xl space-y-4">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-gray-400 flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-blue-400" />
                6-Month Economic Reputation Growth
              </span>
              <span className="text-emerald-400 font-bold">{user.reputationScore} Points</span>
            </div>

            {/* SVG Wave Chart Mock */}
            <div className="h-28 w-full relative pt-4 flex items-end justify-between px-2 gap-2">
              {[0, 20, 40, 60, 80, user.reputationScore].map((val, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                  <span className="text-[10px] font-mono text-gray-500 group-hover:text-white transition-colors">{val}</span>
                  <div 
                    style={{ height: `${val}%` }} 
                    className="w-full rounded-t-lg bg-gradient-to-t from-[#2775CA]/20 via-purple-600/60 to-blue-400 border-t-2 border-blue-300 group-hover:brightness-125 transition-all relative"
                  >
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white shadow-[0_0_8px_#60A5FA] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <span className="text-[10px] font-mono text-gray-500">M{i+1}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* REPUTATION TIERS TABLE */}
      <div className="space-y-6 pt-6 border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Arc Reputation Hierarchy</h2>
            <p className="text-sm text-gray-400 mt-1">Economic privilege scaling strictly through non-custodial delivery.</p>
          </div>
          <span className="text-xs font-mono text-blue-400 bg-blue-500/10 px-3 py-1.5 rounded-xl border border-blue-500/20 w-fit">
            Your Tier: {user.badge} ({user.reputationScore} pts)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {REPUTATION_TIERS.map((t) => {
            const isCurrent = user.reputationScore >= t.min && user.reputationScore < t.min + 20;
            return (
              <div
                key={t.name}
                className={`p-6 rounded-2xl border transition-all flex flex-col justify-between ${
                  isCurrent
                    ? 'bg-[#141822] border-blue-500/60 shadow-[0_0_30px_rgba(59,130,246,0.2)]'
                    : 'bg-[#10131A] border-white/5 hover:border-white/15'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-gray-400 font-bold">{t.min}+ Points</span>
                    {isCurrent && (
                      <span className="text-[9px] font-mono uppercase bg-blue-500 text-white px-2 py-0.5 rounded font-black">
                        Current
                      </span>
                    )}
                  </div>
                  <h4 className={`text-lg font-bold ${t.text}`}>{t.name}</h4>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 text-xs font-mono text-gray-300 flex items-center justify-between">
                  <span>Perk</span>
                  <span className="font-bold text-emerald-400">{t.multiplier}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
