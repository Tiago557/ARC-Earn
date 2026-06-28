import React, { useState } from 'react';
import { Bounty, PageView } from '../types';
import { CURRENT_USER } from '../mockData';
import { motion } from 'motion/react';
import { Plus, ShieldCheck, ArrowRight, DollarSign, Activity } from 'lucide-react';
import { useAccount } from 'wagmi';
import { useReputation } from '../../hooks/useArcEarn';
import { shortAddress } from '../../lib/web3/mappers';

interface DashboardViewProps {
  bounties: Bounty[];
  onSelectBounty: (bounty: Bounty) => void;
  onNavigate: (view: PageView) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ bounties, onSelectBounty, onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'working' | 'created' | 'completed'>('working');
  const { address } = useAccount();
  const { profile } = useReputation();
  const user = profile ?? CURRENT_USER;
  const displayAddress = address ? shortAddress(address) : CURRENT_USER.address;

  const myCreated = bounties.filter((b) => (
    address && b.creatorAddressFull?.toLowerCase() === address.toLowerCase()
  ));
  const myWorking = bounties.filter((b) => (
    address && b.winner?.toLowerCase() === address.toLowerCase() && (b.status === 'In Progress' || b.status === 'Under Review')
  ));
  const myCompleted = bounties.filter((b) => (
    address && b.winner?.toLowerCase() === address.toLowerCase() && b.status === 'Completed'
  ));

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen space-y-10">
      
      {/* Top Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#10131A] via-[#141822] to-[#1A2234] border border-blue-500/30 p-8 sm:p-10 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
          <div className="flex items-center gap-5">
            <img src={CURRENT_USER.avatar} alt="" className="w-20 h-20 rounded-3xl object-cover border-2 border-blue-400 shadow-xl" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-3xl font-extrabold text-white">{address ? 'Connected Wallet' : CURRENT_USER.name}</h1>
                <span className="text-xs font-mono bg-blue-500/20 text-blue-300 px-2.5 py-0.5 rounded-full border border-blue-500/30">
                  {user.badge}
                </span>
              </div>
              <div className="text-sm font-mono text-gray-400 mt-1">{displayAddress}</div>
              <div className="flex items-center gap-4 mt-3 text-xs text-gray-300">
                <span className="flex items-center text-emerald-400 font-mono font-bold">
                  <ShieldCheck className="w-4 h-4 mr-1" /> Rep Score: {user.reputationScore}
                </span>
                <span>•</span>
                <span>Completed: {user.completedTasks} tasks</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => onNavigate('create')}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#2775CA] to-blue-500 hover:from-blue-600 hover:to-blue-400 text-white font-bold text-sm shadow-lg flex items-center gap-2 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Deposit Escrow & Post Bounty
            </button>
          </div>
        </div>

        {/* Financial KPI bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 mt-8 border-t border-white/10 font-mono">
          <div className="bg-[#0A0B0F]/60 p-4 rounded-2xl border border-white/5">
            <div className="text-xs text-gray-400">Total Escrow Earnings</div>
            <div className="text-2xl font-black text-emerald-400 mt-1">${user.totalEarnedUSDC.toLocaleString()}</div>
          </div>
          <div className="bg-[#0A0B0F]/60 p-4 rounded-2xl border border-white/5">
            <div className="text-xs text-gray-400">Active Work Volume</div>
            <div className="text-2xl font-black text-[#60A5FA] mt-1">${myWorking.reduce((sum, b) => sum + b.rewardUSDC, 0).toLocaleString()}</div>
          </div>
          <div className="bg-[#0A0B0F]/60 p-4 rounded-2xl border border-white/5">
            <div className="text-xs text-gray-400">Escrow Locked</div>
            <div className="text-2xl font-black text-amber-400 mt-1">${myCreated.filter((b) => b.status !== 'Completed').reduce((sum, b) => sum + b.rewardUSDC, 0).toLocaleString()}</div>
          </div>
          <div className="bg-[#0A0B0F]/60 p-4 rounded-2xl border border-white/5">
            <div className="text-xs text-gray-400">Dispute Rate</div>
            <div className="text-2xl font-black text-slate-300 mt-1">0.0%</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-3 font-mono text-sm">
          <button
            onClick={() => setActiveTab('working')}
            className={`px-5 py-2.5 rounded-xl font-bold transition-all ${
              activeTab === 'working' ? 'bg-[#2775CA] text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Active Work ({myWorking.length})
          </button>
          <button
            onClick={() => setActiveTab('created')}
            className={`px-5 py-2.5 rounded-xl font-bold transition-all ${
              activeTab === 'created' ? 'bg-[#2775CA] text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Bounties I Created ({myCreated.length})
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`px-5 py-2.5 rounded-xl font-bold transition-all ${
              activeTab === 'completed' ? 'bg-[#2775CA] text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Settled Archive ({myCompleted.length})
          </button>
        </div>

        <button onClick={() => onNavigate('explore')} className="text-xs font-mono text-blue-400 hover:text-blue-300 flex items-center gap-1">
          Explore All Bounties <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Content list */}
      <div className="space-y-4">
        {activeTab === 'working' && myWorking.length === 0 && (
          <div className="text-center py-20 bg-[#10131A] rounded-3xl border border-white/10 p-8">
            <Activity className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white">No Active Tasks</h3>
            <p className="text-sm text-gray-400 mt-1 max-w-md mx-auto">You aren't currently working on any bounties. Pick up a task from the global marketplace to start earning instant settlement USDC.</p>
            <button onClick={() => onNavigate('explore')} className="mt-6 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-colors">
              Browse Open Escrows
            </button>
          </div>
        )}

        {activeTab === 'created' && myCreated.length === 0 && (
          <div className="text-center py-20 bg-[#10131A] rounded-3xl border border-white/10 p-8">
            <DollarSign className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white">No Created Bounties</h3>
            <p className="text-sm text-gray-400 mt-1 max-w-md mx-auto">You haven't funded any smart contract escrows yet.</p>
            <button onClick={() => onNavigate('create')} className="mt-6 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-colors">
              Create First Bounty
            </button>
          </div>
        )}

        {(activeTab === 'working' ? myWorking : activeTab === 'created' ? myCreated : myCompleted).map((b) => (
          <motion.div
            key={b.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => onSelectBounty(b)}
            className="p-6 rounded-2xl bg-[#10131A] border border-white/10 hover:border-blue-500/40 transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-6 group"
          >
            <div className="space-y-2 max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/30 text-blue-300">
                  USDC
                </span>
                <span className="text-xs text-gray-400 font-mono">• ID: {b.id}</span>
                <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${
                  b.status === 'In Progress' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30' :
                  b.status === 'Under Review' ? 'bg-purple-500/10 text-purple-300 border border-purple-500/30' :
                  'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                }`}>
                  {b.status.toUpperCase()}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                {b.title}
              </h3>
              <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                {b.description}
              </p>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-8 shrink-0 border-t md:border-t-0 pt-4 md:pt-0 border-white/10 font-mono">
              <div className="text-left md:text-right">
                <div className="text-[10px] text-gray-500 uppercase">Escrow Payout</div>
                <div className="text-xl font-black text-emerald-400">${b.rewardUSDC.toLocaleString()} USDC</div>
              </div>

              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
};
