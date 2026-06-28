import React, { useState } from 'react';
import { Category, Difficulty, Bounty } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Coins, Clock, ShieldCheck, Zap, Plus, X, Eye, CheckCircle2, ArrowRight } from 'lucide-react';
import { CURRENT_USER } from '../mockData';
import { useCreateBounty } from '../../hooks/useArcEarn';

interface CreateBountyProps {
  onBountyCreated: (newBounty: Bounty) => void;
  isConnected: boolean;
  onOpenWallet: () => void;
}

export const CreateBounty: React.FC<CreateBountyProps> = ({
  onBountyCreated,
  isConnected,
  onOpenWallet,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [rewardAmount, setRewardAmount] = useState<number | ''>(250);
  const [category, setCategory] = useState<Category>('Design');
  const [deadline, setDeadline] = useState('July 10, 2026');
  const [difficulty, setDifficulty] = useState<Difficulty>('Intermediate');
  const [requirements, setRequirements] = useState<string[]>([
    'Deliver clean production-ready Figma assets or source code',
    'Include documentation walkthrough notes'
  ]);
  const [newReq, setNewReq] = useState('');
  const [tagsInput, setTagsInput] = useState('UI/UX, Web3, Arc Earn');
  
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const createBounty = useCreateBounty();

  const categories: Category[] = ['Design', 'Development', 'Content & Copy', 'Research & AI', 'Marketing', 'Audit'];
  const difficulties: Difficulty[] = ['Beginner', 'Intermediate', 'Expert'];

  const addRequirement = () => {
    if (newReq.trim()) {
      setRequirements([...requirements, newReq.trim()]);
      setNewReq('');
    }
  };

  const removeRequirement = (idx: number) => {
    setRequirements(requirements.filter((_, i) => i !== idx));
  };

  const parsedTags = tagsInput.split(',').map(t => t.trim().replace(/^#/, '')).filter(Boolean);

  const previewBounty: Bounty = {
    id: 'preview-live',
    title: title || 'Untitled Stablecoin Bounty Listing...',
    description: description || 'Provide detailed brief instructions for contributors to execute...',
    rewardUSDC: typeof rewardAmount === 'number' ? rewardAmount : 0,
    category: category,
    creatorName: CURRENT_USER.name,
    creatorAvatar: CURRENT_USER.avatar,
    creatorAddress: CURRENT_USER.address,
    difficulty: difficulty,
    timeRemaining: '7 days left',
    deadline: deadline || 'July 10, 2026',
    applicantsCount: 0,
    status: 'Open',
    tags: parsedTags.length > 0 ? parsedTags : ['Stablecoin', 'Bounty'],
    createdDate: 'Just now',
    requirements: requirements
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected) {
      onOpenWallet();
      return;
    }
    setError(null);

    const created: Bounty = {
      ...previewBounty,
      id: `bounty-${Date.now()}`,
      title: title || 'New USDC Bounty Listing'
    };

    try {
      await createBounty.mutateAsync({
        title: created.title,
        description: created.description,
        rewardUSDC: created.rewardUSDC,
        deadline,
        category,
        difficulty,
        requirements,
        tags: parsedTags,
      });
      setSubmitted(true);
      onBountyCreated(created);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create bounty');
    }
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      
      {/* Header */}
      <div className="mb-10 pb-8 border-b border-white/10">
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] bg-[#2775CA]/10 px-3.5 py-1.5 rounded-full border border-[#2775CA]/30">
          Spawn Escrow Bounty
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mt-3">
          Create Bounty
        </h1>
        <p className="text-gray-400 text-base mt-2 max-w-3xl">
          Define task parameters, set your guaranteed USDC yield, and broadcast to 4,800+ audited Web3 freelancers globally.
        </p>
      </div>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl mx-auto py-20 px-8 rounded-3xl bg-[#10131A] border border-emerald-500/40 text-center shadow-[0_0_60px_rgba(16,185,129,0.2)] space-y-6"
        >
          <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center mx-auto text-emerald-400 text-4xl shadow-xl">
            ✓
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Escrow Funded & Spawned!</h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            Your bounty deposit of <span className="font-mono font-bold text-[#60A5FA]">{rewardAmount} USDC</span> has been locked into the Arc Earn smart escrow vault on Arc testnet. Redirecting to marketplace...
          </p>
        </motion.div>
      ) : (
        /* Form & Right Sidebar Live Preview Grid (Requested in Prompt) */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT: FORM */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 bg-[#10131A] rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl space-y-8">
            
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-blue-400" />
                <span>Bounty Specifications</span>
              </h2>
              <span className="text-xs font-mono text-gray-400">Step 1 of 1 • Escrow Setup</span>
            </div>

            {/* Title */}
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-gray-300 block mb-2 font-semibold">
                Bounty Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Design 3D Spline Interactive Hero Asset for DeFi App"
                className="w-full bg-[#141822] border border-white/10 rounded-2xl px-4 py-4 text-white placeholder-gray-500 text-base font-medium focus:outline-none focus:border-blue-500 transition-all shadow-inner"
              />
            </div>

            {/* Category & Difficulty Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-gray-300 block mb-2 font-semibold">
                  Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Category)}
                  className="w-full bg-[#141822] border border-white/10 rounded-2xl px-4 py-4 text-sm font-mono text-white focus:outline-none focus:border-blue-500"
                >
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-gray-300 block mb-2 font-semibold">
                  Difficulty Level *
                </label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                  className="w-full bg-[#141822] border border-white/10 rounded-2xl px-4 py-4 text-sm font-mono text-white focus:outline-none focus:border-blue-500"
                >
                  {difficulties.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </div>

            {/* Reward & Deadline */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#141822]/60 p-6 rounded-2xl border border-blue-500/20">
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-[#60A5FA] block mb-2 font-bold flex items-center gap-1.5">
                  <Coins className="w-4 h-4" />
                  Reward Amount (USDC) *
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="10"
                    max="50000"
                    required
                    value={rewardAmount}
                    onChange={(e) => setRewardAmount(e.target.value === '' ? '' : Number(e.target.value))}
                    className="w-full bg-[#0A0B0F] border border-blue-500/40 rounded-xl pl-4 pr-16 py-3.5 text-2xl font-black font-mono text-[#60A5FA] focus:outline-none focus:border-blue-400"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-xs bg-[#2775CA] text-white px-2.5 py-1 rounded-md">
                    USDC
                  </span>
                </div>
              </div>

              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-gray-300 block mb-2 font-semibold flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-purple-400" />
                  Estimated Deadline *
                </label>
                <input
                  type="text"
                  required
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  placeholder="e.g., July 15, 2026"
                  className="w-full bg-[#0A0B0F] border border-white/10 rounded-xl px-4 py-3.5 text-sm font-mono text-white focus:outline-none focus:border-purple-400"
                >
                </input>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-gray-300 block mb-2 font-semibold">
                Detailed Brief & Task Scope *
              </label>
              <textarea
                rows={6}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain the background, key objectives, reference designs, and desired final formats..."
                className="w-full bg-[#141822] border border-white/10 rounded-2xl p-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 leading-relaxed"
              />
            </div>

            {/* Requirements List Builder */}
            <div className="space-y-3">
              <label className="text-xs font-mono uppercase tracking-wider text-gray-300 block font-semibold">
                Acceptance Requirements *
              </label>
              
              <div className="space-y-2">
                {requirements.map((req, i) => (
                  <div key={i} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#141822] border border-white/5 text-sm text-gray-200">
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                      <span>{req}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => removeRequirement(i)}
                      className="text-gray-500 hover:text-red-400 p-1"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={newReq}
                  onChange={(e) => setNewReq(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addRequirement())}
                  placeholder="Add a required deliverable or verification step..."
                  className="flex-1 bg-[#141822] border border-white/10 rounded-xl px-4 py-2.5 text-xs font-mono text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={addRequirement}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-mono font-bold flex items-center gap-1 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add
                </button>
              </div>
            </div>

            {/* Tags */}
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-gray-300 block mb-2 font-semibold">
                Skills & Tags (comma separated)
              </label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="React, Spline, Smart Contracts, Figma"
                className="w-full bg-[#141822] border border-white/10 rounded-2xl px-4 py-3.5 text-sm font-mono text-gray-300 focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Submit Button */}
            {error && (
              <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                {error}
              </div>
            )}

            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Escrow locked via audited smart contract</span>
              </div>

              <button
                type="submit"
                disabled={createBounty.isPending}
                className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-gradient-to-r from-[#2775CA] via-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold text-base shadow-[0_0_35px_rgba(39,117,202,0.45)] transition-all flex items-center justify-center gap-2 active:scale-95 group"
              >
                <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span>{createBounty.isPending ? 'Uploading, Approving & Funding...' : isConnected ? `Fund & Spawn (${rewardAmount || 0} USDC)` : 'Connect Wallet to Spawn'}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </form>

          {/* RIGHT SIDEBAR: LIVE PREVIEW CARD (Requested in Prompt) */}
          <div className="lg:col-span-5 sticky top-28 space-y-6">
            <div className="flex items-center justify-between px-2">
              <span className="text-xs font-mono uppercase tracking-wider text-blue-400 flex items-center gap-1.5 font-bold">
                <Eye className="w-4 h-4 animate-pulse" />
                Live Card Preview
              </span>
              <span className="text-[10px] font-mono text-gray-500">Updates instantly</span>
            </div>

            {/* Render live preview inside standard card container */}
            <div className="p-1 rounded-[26px] bg-gradient-to-br from-blue-500/30 via-purple-500/20 to-white/5 shadow-2xl">
              <div className="rounded-3xl bg-[#10131A] p-7 border border-white/10 space-y-6">
                
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300">
                    {previewBounty.category}
                  </span>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-semibold">
                    ● Live Escrow
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white tracking-tight leading-snug">
                  {previewBounty.title}
                </h3>

                <p className="text-sm text-gray-400 line-clamp-3 leading-relaxed">
                  {previewBounty.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {previewBounty.tags.map(t => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-gray-400 border border-white/5">
                      #{t}
                    </span>
                  ))}
                </div>

                <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-mono text-gray-500 uppercase">Guaranteed Yield</div>
                    <div className="text-3xl font-black font-mono text-[#60A5FA] mt-0.5">
                      {previewBounty.rewardUSDC} <span className="text-xs font-bold text-white bg-[#2775CA] px-2 py-0.5 rounded">USDC</span>
                    </div>
                  </div>
                  <div className="text-right text-xs font-mono text-gray-400">
                    <div>{previewBounty.deadline}</div>
                    <div className="text-purple-400 mt-1">Tier • {previewBounty.difficulty}</div>
                  </div>
                </div>

              </div>
            </div>

            <div className="bg-[#10131A]/60 p-5 rounded-2xl border border-white/5 text-xs font-mono text-gray-400 leading-relaxed">
              💡 <strong>Creator Tip:</strong> Bounties with clear acceptance requirements and verified Arc reputation tiers receive 3.4x faster applicant submissions.
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
