import React, { useState, useMemo } from 'react';
import { Bounty, Category, Difficulty } from '../types';
import { MOCK_BOUNTIES } from '../mockData';
import { BountyCard } from './BountyCard';
import { EmptyState } from './EmptyState';
import { Search, Filter, SlidersHorizontal, Sparkles, FolderSearch, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ExploreBountiesProps {
  bounties?: Bounty[];
  onSelectBounty: (bounty: Bounty) => void;
}

export const ExploreBounties: React.FC<ExploreBountiesProps> = ({ bounties, onSelectBounty }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [rewardMin, setRewardMin] = useState<number>(0);

  const categories: Category[] = [
    'All',
    'Design',
    'Development',
    'Content & Copy',
    'Research & AI',
    'Marketing',
    'Audit'
  ];

  const difficulties = ['All', 'Beginner', 'Intermediate', 'Expert'];
  const statuses = ['All', 'Open', 'In Progress', 'Under Review', 'Completed'];

  const filteredBounties = useMemo(() => {
    const list = bounties || MOCK_BOUNTIES;
    return list.filter((b) => {
      const matchesSearch = 
        b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCat = selectedCategory === 'All' || b.category === selectedCategory;
      const matchesDiff = selectedDifficulty === 'All' || b.difficulty === selectedDifficulty;
      const matchesStatus = selectedStatus === 'All' || b.status === selectedStatus;
      const matchesReward = b.rewardUSDC >= rewardMin;

      return matchesSearch && matchesCat && matchesDiff && matchesStatus && matchesReward;
    });
  }, [searchQuery, selectedCategory, selectedDifficulty, selectedStatus, rewardMin]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedDifficulty('All');
    setSelectedStatus('All');
    setRewardMin(0);
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      
      {/* Top Banner Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-white/10">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] bg-[#2775CA]/10 px-3 py-1 rounded-full border border-[#2775CA]/30">
            Stablecoin Escrow Network
          </span>
          <h1 id="2iy6mu" className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mt-3">
            Explore Bounties
          </h1>
          <p className="text-gray-400 text-base mt-2">
            Discover instant settlement tasks. Complete work, verify outputs, and claim guaranteed USDC rewards.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-[#10131A] p-3 rounded-2xl border border-white/10 font-mono text-sm">
          <span className="text-gray-400">Showing</span>
          <span className="text-blue-400 font-bold">{filteredBounties.length}</span>
          <span className="text-gray-400">bounties funded</span>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-[#10131A] rounded-3xl p-6 border border-white/10 shadow-2xl mb-10 space-y-6">
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by keyword, Arc Earn area, or tag (e.g., 'Spline', 'USDC', 'Translation')..."
            className="w-full bg-[#141822] border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500 transition-all shadow-inner"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs bg-white/10 text-gray-300 hover:text-white px-2.5 py-1 rounded-lg"
            >
              Clear
            </button>
          )}
        </div>

        {/* Filter Chips - Categories */}
        <div className="space-y-2">
          <label className="text-xs font-mono uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-blue-400" />
            Category Filter
          </label>
          <div className="flex flex-wrap gap-2 pt-1">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all duration-200 active:scale-95 ${
                    active
                      ? 'bg-gradient-to-r from-[#2775CA] to-blue-500 text-white shadow-lg shadow-blue-500/25 border border-blue-400'
                      : 'bg-[#141822] text-gray-400 hover:text-white border border-white/5 hover:border-white/20'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Secondary Filter Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/5">
          
          {/* Difficulty */}
          <div>
            <label className="text-xs font-mono uppercase text-gray-400 block mb-2">Difficulty</label>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full bg-[#141822] border border-white/10 rounded-xl px-3 py-2.5 text-xs font-mono text-gray-200 focus:outline-none focus:border-blue-500"
            >
              {difficulties.map((d) => (
                <option key={d} value={d}>{d === 'All' ? 'All Difficulties' : d}</option>
              ))}
            </select>
          </div>

          {/* Status */}
          <div>
            <label className="text-xs font-mono uppercase text-gray-400 block mb-2">Status</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full bg-[#141822] border border-white/10 rounded-xl px-3 py-2.5 text-xs font-mono text-gray-200 focus:outline-none focus:border-blue-500"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s}</option>
              ))}
            </select>
          </div>

          {/* Min Reward */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-mono uppercase text-gray-400">Min Reward</label>
              <span className="text-xs font-mono font-bold text-blue-400">{rewardMin} USDC</span>
            </div>
            <input
              type="range"
              min="0"
              max="1000"
              step="50"
              value={rewardMin}
              onChange={(e) => setRewardMin(Number(e.target.value))}
              className="w-full accent-blue-500 bg-white/10 h-2 rounded-lg cursor-pointer"
            />
          </div>

        </div>

        {/* Active filter count & reset */}
        {(selectedCategory !== 'All' || selectedDifficulty !== 'All' || selectedStatus !== 'All' || rewardMin > 0 || searchQuery) && (
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-blue-400 font-mono">Filters active</span>
            <button
              onClick={resetFilters}
              className="text-xs text-gray-400 hover:text-white flex items-center gap-1 underline font-mono"
            >
              <RefreshCw className="w-3 h-3" />
              Reset all filters
            </button>
          </div>
        )}

      </div>

      {/* Bounties Grid / Empty State */}
      <AnimatePresence mode="popLayout">
        {filteredBounties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredBounties.map((bounty, index) => (
              <BountyCard
                key={bounty.id}
                bounty={bounty}
                onSelect={onSelectBounty}
                index={index}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={FolderSearch}
            title="No Matching Bounties Found"
            description="No bounties match your chosen filter criteria. Try lowering the USDC reward threshold or choosing a different category."
            actionLabel="Reset Filters"
            onAction={resetFilters}
          />
        )}
      </AnimatePresence>

    </div>
  );
};
