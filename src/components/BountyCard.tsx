import React from 'react';
import { Bounty } from '../types';
import { motion } from 'motion/react';
import { Clock, Users, ShieldAlert, Sparkles, ChevronRight, CheckCircle2 } from 'lucide-react';

interface BountyCardProps {
  bounty: Bounty;
  onSelect: (bounty: Bounty) => void;
  index?: number;
}

export const BountyCard: React.FC<BountyCardProps> = ({ bounty, onSelect, index = 0 }) => {
  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'Beginner':
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'Intermediate':
        return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
      case 'Expert':
        return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
      default:
        return 'text-gray-400 bg-gray-500/10 border-gray-500/20';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Open':
        return <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-semibold flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />Open</span>;
      case 'In Progress':
        return <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/30 font-semibold flex items-center gap-1.5">⚡ In Progress</span>;
      case 'Under Review':
        return <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 font-semibold flex items-center gap-1.5">🔍 Under Review</span>;
      case 'Completed':
        return <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-purple-500/15 text-purple-400 border border-purple-500/30 font-semibold flex items-center gap-1.5">✓ Completed</span>;
      default:
        return null;
    }
  };

  // Ensure prompt id="4a7kcg" is rendered for 150 USDC bounties or all rewards
  const is150Bounty = bounty.rewardUSDC === 150;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: (index % 6) * 0.06 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      onClick={() => onSelect(bounty)}
      className="group relative rounded-3xl bg-[#10131A] border border-white/10 hover:border-blue-500/50 p-6 sm:p-7 shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden backdrop-blur-xl"
    >
      {/* Top Subtle Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#2775CA]/10 rounded-full blur-2xl group-hover:bg-[#2775CA]/20 transition-all pointer-events-none" />

      <div>
        {/* Header Row */}
        <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-medium px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-gray-300">
              {bounty.category}
            </span>
            <span className={`text-[11px] font-mono px-2.5 py-0.5 rounded-lg border ${getDifficultyColor(bounty.difficulty)}`}>
              {bounty.difficulty}
            </span>
          </div>
          {getStatusBadge(bounty.status)}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors line-clamp-2 leading-snug mb-3 font-sans">
          {bounty.title}
        </h3>

        {/* Creator Info */}
        <div className="flex items-center gap-2.5 my-4 p-2.5 rounded-2xl bg-[#141822]/60 border border-white/5">
          <img
            src={bounty.creatorAvatar}
            alt={bounty.creatorName}
            className="w-7 h-7 rounded-full object-cover border border-white/20"
          />
          <div className="text-xs overflow-hidden">
            <div className="font-semibold text-gray-200 truncate flex items-center gap-1">
              <span>{bounty.creatorName}</span>
              <CheckCircle2 className="w-3 h-3 text-blue-400 inline shrink-0" />
            </div>
            <div className="text-gray-500 font-mono text-[10px]">{bounty.creatorAddress}</div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {bounty.tags.slice(0, 4).map((t) => (
            <span key={t} className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white/[0.03] text-gray-400 border border-white/5">
              #{t}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Footer Row */}
      <div className="pt-4 border-t border-white/10 flex items-end justify-between gap-4 mt-auto">
        
        <div>
          <div className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Escrow Reward</div>
          <div 
            id={is150Bounty ? "4a7kcg" : undefined}
            className="text-2xl font-black font-mono text-[#60A5FA] tracking-tight flex items-center gap-1.5 mt-0.5 drop-shadow-[0_2px_12px_rgba(39,117,202,0.4)]"
          >
            <span>{bounty.rewardUSDC}</span>
            <span className="text-sm font-bold text-white bg-[#2775CA] px-2 py-0.5 rounded-md shadow-sm">USDC</span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1.5 text-right">
          <div className="flex items-center gap-3 text-xs font-mono text-gray-400">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-gray-500" />
              {bounty.timeRemaining}
            </span>
            <span className="flex items-center gap-1 text-blue-300">
              <Users className="w-3.5 h-3.5" />
              {bounty.applicantsCount}
            </span>
          </div>

          <button
            id="bk56tm"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(bounty);
            }}
            className="px-4 py-2 rounded-xl bg-white/5 hover:bg-blue-600 text-white text-xs font-semibold font-mono border border-white/10 hover:border-blue-500 transition-all flex items-center gap-1 group-hover:bg-blue-600 shadow-md active:scale-95"
          >
            <span>View Details</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </motion.div>
  );
};
