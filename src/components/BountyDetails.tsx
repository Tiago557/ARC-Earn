import React, { useState } from 'react';
import { Bounty } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Users, ShieldCheck, Share2, ArrowLeft, CheckCircle2, Sparkles, AlertCircle, ExternalLink, Copy, Check } from 'lucide-react';
import { CURRENT_USER } from '../mockData';
import { useAccount } from 'wagmi';
import { type Address } from 'viem';
import { useApplications, useApply, useReleaseReward, useSelectWinner, useSubmitWork } from '../../hooks/useArcEarn';
import { isContractsConfigured } from '../../lib/web3/chains';
import { shortAddress } from '../../lib/web3/mappers';

interface BountyDetailsProps {
  bounty: Bounty | null;
  onClose: () => void;
  isConnected: boolean;
  onOpenWallet: () => void;
}

export const BountyDetails: React.FC<BountyDetailsProps> = ({
  bounty,
  onClose,
  isConnected,
  onOpenWallet,
}) => {
  const [applied, setApplied] = useState(false);
  const [applicationProposal, setApplicationProposal] = useState('');
  const [portfolio, setPortfolio] = useState('');
  const [deliverable, setDeliverable] = useState('');
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const { address } = useAccount();
  const apply = useApply();
  const submitWork = useSubmitWork();
  const releaseReward = useReleaseReward();
  const selectWinner = useSelectWinner();
  const { data: applications = [] } = useApplications(bounty?.id);

  if (!bounty) return null;

  const isCreator = Boolean(address && bounty.creatorAddressFull && address.toLowerCase() === bounty.creatorAddressFull.toLowerCase());
  const isWinner = Boolean(address && bounty.winner && bounty.winner !== '0x0000000000000000000000000000000000000000' && address.toLowerCase() === bounty.winner.toLowerCase());
  const canUseContract = isContractsConfigured && !bounty.id.startsWith('bounty-');
  const canApply = bounty.status === 'Open';
  const statusTone = canApply ? 'text-emerald-400' : bounty.status === 'Completed' ? 'text-purple-400' : 'text-amber-400';
  const statusDot = canApply ? 'bg-emerald-400' : bounty.status === 'Completed' ? 'bg-purple-400' : 'bg-amber-400';
  const applyButtonLabel = !isConnected
    ? 'Connect to Apply'
    : bounty.status === 'Completed'
      ? 'Bounty Completed'
      : canApply
        ? 'Apply for Bounty'
        : `${bounty.status}`;

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError(null);
    if (!canApply) {
      setShowApplyModal(false);
      setActionError(`This bounty is ${bounty.status.toLowerCase()} and no longer accepts applications.`);
      return;
    }
    try {
      await apply.mutateAsync({ bountyId: bounty.id, message: applicationProposal, portfolio });
      setApplied(true);
      setShowApplyModal(false);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Application failed');
    }
  };

  const handleSelectWinner = async (winner: Address) => {
    setActionError(null);
    try {
      await selectWinner.mutateAsync({ bountyId: bounty.id, winner });
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Winner selection failed');
    }
  };

  const handleSubmitWork = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError(null);
    try {
      await submitWork.mutateAsync({ bountyId: bounty.id, deliverable });
      setShowSubmitModal(false);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Submission failed');
    }
  };

  const handleReleaseReward = async () => {
    setActionError(null);
    try {
      await releaseReward.mutateAsync(bounty.id);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Reward release failed');
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-xl flex justify-center p-4 sm:p-6 lg:p-10 animate-fade-in">
      
      <div className="relative w-full max-w-4xl bg-[#0A0B0F] border border-white/15 rounded-3xl shadow-2xl my-auto overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Top Sticky Header */}
        <div className="sticky top-0 z-20 px-6 py-4 bg-[#10131A]/90 backdrop-blur-md border-b border-white/10 flex items-center justify-between">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-sm font-mono text-gray-300 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3.5 py-2 rounded-xl border border-white/5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Marketplace</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full font-bold">
              ● 100% Escrow Funded
            </span>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-10">
          
          {/* HERO CARD (requested in prompt) */}
          <div className="relative rounded-3xl bg-gradient-to-br from-[#141822] via-[#10131A] to-[#0A0B0F] p-8 border border-white/10 shadow-2xl overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#2775CA]/15 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/30 font-semibold">
                  {bounty.category}
                </span>
                <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/30">
                  {bounty.difficulty}
                </span>
              </div>
              <span className="text-xs font-mono text-gray-400">Created {bounty.createdDate}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-6">
              {bounty.title}
            </h1>

            {/* Reward Display Box */}
            <div className="flex flex-wrap items-center justify-between gap-6 bg-[#0A0B0F]/80 p-6 rounded-2xl border border-white/10 my-6">
              <div>
                <div className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-1">Total Bounty Reward</div>
                <div className="text-3xl sm:text-5xl font-black font-mono text-[#60A5FA] tracking-tight flex items-center gap-2">
                  <span>{bounty.rewardUSDC}</span>
                  <span className="text-base sm:text-lg font-bold bg-[#2775CA] text-white px-3 py-1 rounded-xl shadow-lg">USDC</span>
                </div>
              </div>

              <div className="flex items-center gap-6 border-t sm:border-t-0 sm:border-l border-white/10 pt-4 sm:pt-0 sm:pl-6 text-sm font-mono text-gray-300">
                <div>
                  <div className="text-gray-500 text-xs mb-1">Deadline</div>
                  <div className="font-semibold text-white flex items-center gap-1">
                    <Clock className="w-4 h-4 text-blue-400" />
                    {bounty.deadline}
                  </div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs mb-1">Applicants</div>
                  <div className="font-semibold text-white flex items-center gap-1">
                    <Users className="w-4 h-4 text-purple-400" />
                    {bounty.applicantsCount + (applied ? 1 : 0)} Earners
                  </div>
                </div>
              </div>
            </div>

            {/* Creator Row */}
            <div className="flex items-center justify-between flex-wrap gap-4 pt-4 border-t border-white/5">
              <div className="flex items-center gap-3">
                <img src={bounty.creatorAvatar} alt={bounty.creatorName} className="w-10 h-10 rounded-full border border-blue-400 object-cover" />
                <div>
                  <div className="text-sm font-bold text-white flex items-center gap-1.5">
                    <span>{bounty.creatorName}</span>
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-xs font-mono text-gray-400">{bounty.creatorAddress} • Verified Vault</div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20">
                <CheckCircle2 className="w-4 h-4" />
                <span>Instant USDC Settlement Ready</span>
              </div>
            </div>

          </div>

          {/* DESCRIPTION */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white font-mono uppercase tracking-wider text-blue-400">Bounty Brief & Overview</h3>
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed whitespace-pre-line bg-[#10131A] p-6 rounded-2xl border border-white/5">
              {bounty.description}
            </p>
          </div>

          {/* REQUIREMENTS LIST */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white font-mono uppercase tracking-wider text-purple-400">Acceptance Criteria & Requirements</h3>
            <div className="bg-[#10131A] rounded-2xl p-6 border border-white/5 space-y-3">
              {bounty.requirements.map((req, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-gray-300">
                  <div className="w-6 h-6 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 text-xs font-mono font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <span className="leading-relaxed">{req}</span>
                </div>
              ))}
            </div>
          </div>

          {/* TAGS */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase text-gray-500 tracking-wider">Arc Earn Skills & Tags</h4>
            <div className="flex flex-wrap gap-2">
              {bounty.tags.map((t) => (
                <span key={t} className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 font-mono text-xs">
                  #{t}
                </span>
              ))}
            </div>
          </div>

          {canUseContract && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white font-mono uppercase tracking-wider text-emerald-400">On-Chain Applications</h3>
              <div className="bg-[#10131A] rounded-2xl p-6 border border-white/5 space-y-3">
                {applications.length === 0 ? (
                  <div className="text-sm text-gray-400">No applications submitted yet.</div>
                ) : (
                  applications.map((application, index) => (
                    <div key={`${application.applicant}-${index}`} className="flex items-center justify-between gap-4 rounded-xl bg-[#141822] border border-white/5 p-4">
                      <div>
                        <div className="font-mono text-sm text-white">{shortAddress(application.applicant)}</div>
                        <a href={application.applicationURI} target="_blank" rel="noreferrer" className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 mt-1">
                          View application metadata <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      {isCreator && bounty.status === 'Open' && (
                        <button
                          onClick={() => handleSelectWinner(application.applicant)}
                          disabled={selectWinner.isPending}
                          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold font-mono transition-colors"
                        >
                          Select Winner
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {actionError && (
            <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {actionError}
            </div>
          )}

        </div>

        {/* Bottom Sticky Action Footer */}
        <div className="sticky bottom-0 z-20 p-6 bg-[#10131A] border-t border-white/10 flex items-center justify-between gap-4 flex-wrap shadow-2xl">
          <div className="hidden sm:block">
            <div className="text-xs text-gray-400 font-mono">Bounty Status</div>
            <div className={`text-sm font-bold ${statusTone} font-mono flex items-center gap-1.5`}>
              <span className={`w-2 h-2 rounded-full ${statusDot} ${canApply ? 'animate-ping' : ''}`} />
              {canApply ? 'Open for Applications' : bounty.status}
            </div>
          </div>

          <div className="flex items-center gap-4 flex-1 sm:flex-initial justify-end">
            {/* Share Button (requested ID s8khv5) */}
            <button
              id="s8khv5"
              onClick={handleShare}
              className="px-6 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 hover:text-white font-medium text-sm transition-all flex items-center gap-2 active:scale-95"
            >
              {copiedShare ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
              <span>{copiedShare ? 'Copied Link!' : 'Share'}</span>
            </button>

            {/* Apply Button (requested ID 3tzj1m) */}
            {applied ? (
              <div className="px-8 py-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold text-sm font-mono flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>Application Submitted!</span>
              </div>
            ) : (
              <button
                id="3tzj1m"
                onClick={() => {
                  if (!isConnected) {
                    onOpenWallet();
                  } else if (!canUseContract) {
                    setActionError('Configure NEXT_PUBLIC_BOUNTY_CONTRACT and NEXT_PUBLIC_USDC, then load a contract bounty to apply.');
                  } else if (!canApply) {
                    setActionError(`This bounty is ${bounty.status.toLowerCase()} and no longer accepts applications.`);
                  } else {
                    setShowApplyModal(true);
                  }
                }}
                disabled={apply.isPending || !canApply}
                className={`flex-1 sm:flex-initial px-10 py-3.5 rounded-2xl text-white font-bold text-base transition-all flex items-center justify-center gap-2 group ${
                  canApply
                    ? 'bg-gradient-to-r from-[#2775CA] via-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 shadow-[0_0_30px_rgba(39,117,202,0.5)] active:scale-95'
                    : 'bg-white/5 border border-white/10 text-gray-400 cursor-not-allowed'
                }`}
              >
                <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                <span>{apply.isPending ? 'Submitting...' : applyButtonLabel}</span>
              </button>
            )}
            {isWinner && bounty.status === 'In Progress' && (
              <button
                onClick={() => setShowSubmitModal(true)}
                className="px-8 py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm transition-colors"
              >
                Submit Work
              </button>
            )}
            {isCreator && bounty.status === 'Under Review' && (
              <button
                onClick={handleReleaseReward}
                disabled={releaseReward.isPending}
                className="px-8 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors"
              >
                {releaseReward.isPending ? 'Releasing...' : 'Release Reward'}
              </button>
            )}
          </div>
        </div>

      </div>

      {/* Application Submission Modal */}
      <AnimatePresence>
        {showApplyModal && canApply && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowApplyModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg rounded-3xl bg-[#10131A] border border-white/15 p-8 shadow-2xl z-10 space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <h3 className="text-xl font-bold text-white">Submit Bounty Proposal</h3>
                <span className="font-mono text-xs text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                  {bounty.rewardUSDC} USDC
                </span>
              </div>

              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-mono uppercase text-gray-400 block mb-1">Submitting As</label>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-[#141822] border border-white/5">
                    <img src={CURRENT_USER.avatar} alt="You" className="w-8 h-8 rounded-full border border-blue-400" />
                    <div>
                      <div className="text-sm font-semibold text-white">{CURRENT_USER.name}</div>
                      <div className="text-xs font-mono text-gray-400">{CURRENT_USER.address} • Rep {CURRENT_USER.reputationScore}</div>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono uppercase text-gray-400 block mb-1">
                    Execution Plan & Portfolio Reference (Required)
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={applicationProposal}
                    onChange={(e) => setApplicationProposal(e.target.value)}
                    placeholder="Briefly explain how you will complete this bounty, timeline, and link to previous relevant work or GitHub/Figma repo..."
                    className="w-full bg-[#141822] border border-white/10 rounded-2xl p-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono uppercase text-gray-400 block mb-1">
                    Portfolio or Proof Link
                  </label>
                  <input
                    value={portfolio}
                    onChange={(e) => setPortfolio(e.target.value)}
                    placeholder="https://github.com/you/project or https://figma.com/..."
                    className="w-full bg-[#141822] border border-white/10 rounded-2xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="bg-blue-500/10 rounded-2xl p-4 border border-blue-500/20 text-xs text-blue-300 flex items-start gap-2.5 leading-relaxed">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-blue-400" />
                  <span>
                    Upon completion approval by {bounty.creatorName}, the <strong>{bounty.rewardUSDC} USDC</strong> escrow deposit will settle directly to your connected wallet address with zero gas fees.
                  </span>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowApplyModal(false)}
                    className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 font-medium text-sm transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={apply.isPending}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#2775CA] to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold text-sm shadow-lg shadow-blue-500/30 transition-all"
                  >
                    {apply.isPending ? 'Confirming...' : 'Confirm & Apply'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSubmitModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSubmitModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg rounded-3xl bg-[#10131A] border border-white/15 p-8 shadow-2xl z-10 space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <h3 className="text-xl font-bold text-white">Submit Deliverable</h3>
                <span className="font-mono text-xs text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
                  #{bounty.id}
                </span>
              </div>
              <form onSubmit={handleSubmitWork} className="space-y-4">
                <textarea
                  rows={5}
                  required
                  value={deliverable}
                  onChange={(e) => setDeliverable(e.target.value)}
                  placeholder="Link your final deliverable, repository, design file, audit report, or proof of completion..."
                  className="w-full bg-[#141822] border border-white/10 rounded-2xl p-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                />
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowSubmitModal(false)}
                    className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 font-medium text-sm transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitWork.isPending}
                    className="flex-1 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm transition-all"
                  >
                    {submitWork.isPending ? 'Confirming...' : 'Submit Work'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
