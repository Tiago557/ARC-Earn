import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Shield, Code2, Cpu, CheckCircle2, Lock, ArrowRight, ExternalLink, Sparkles, FileText, Database } from 'lucide-react';
import { PageView } from '../types';

interface DocsViewProps {
  onNavigate: (view: PageView) => void;
}

export const DocsView: React.FC<DocsViewProps> = ({ onNavigate }) => {
  const [activeSection, setActiveSection] = useState<'overview' | 'escrow' | 'reputation' | 'disputes'>('overview');

  const sections = [
    { id: 'overview', title: '1. Arc Earn Architecture', icon: Cpu },
    { id: 'escrow', title: '2. Deterministic Escrow', icon: Lock },
    { id: 'reputation', title: '3. Arc Reputation', icon: Shield },
    { id: 'disputes', title: '4. Dispute Arbitration', icon: FileText },
  ];

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col lg:flex-row gap-10">
        
        {/* Sidebar Nav */}
        <div className="lg:w-72 shrink-0 space-y-6">
          <div className="p-6 rounded-3xl bg-[#10131A] border border-white/10 shadow-xl space-y-3">
            <div className="flex items-center gap-2 text-blue-400 font-mono text-xs uppercase tracking-wider mb-2">
              <BookOpen className="w-4 h-4" /> Arc Earn Docs v2.4
            </div>
            <h2 className="text-xl font-extrabold text-white">Documentation</h2>
            <p className="text-xs text-gray-400 leading-relaxed">
              Complete technical specifications for Arc Earn smart escrow and on-chain reputation.
            </p>

            <div className="pt-4 space-y-1.5 border-t border-white/10">
              {sections.map((s) => {
                const Icon = s.icon;
                const isActive = activeSection === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => setActiveSection(s.id as any)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-mono text-xs text-left transition-all ${
                      isActive
                        ? 'bg-blue-600 text-white font-bold shadow-lg shadow-blue-600/30'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    {s.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-gradient-to-br from-blue-900/20 to-[#10131A] border border-blue-500/30 text-center space-y-3">
            <Sparkles className="w-6 h-6 text-blue-400 mx-auto animate-pulse" />
            <h3 className="text-sm font-bold text-white">Ready to start?</h3>
            <p className="text-xs text-gray-400">Deploy your first escrow-locked bounty in under 2 minutes.</p>
            <button
              onClick={() => onNavigate('create')}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-[#2775CA] text-white font-mono text-xs font-bold hover:brightness-110 transition-all shadow-md"
            >
              Launch Bounty App →
            </button>
          </div>
        </div>

        {/* Content Panel */}
        <div className="flex-1 rounded-3xl bg-[#10131A] border border-white/10 p-8 sm:p-12 shadow-2xl space-y-8">
          
          {activeSection === 'overview' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <span className="text-xs font-mono text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                SYSTEM ARCHITECTURE
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Arc Earn Freelance Marketplace
              </h1>
              <p className="text-gray-300 text-base leading-relaxed">
                Arc Earn replaces traditional Web2 middleman marketplaces with self-executing smart contracts on Arc testnet. Funds are locked strictly in audited smart contract vaults prior to task initiation.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                <div className="p-5 rounded-2xl bg-[#141822] border border-white/5 space-y-2">
                  <div className="text-blue-400 font-mono text-xs font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 0% Hidden Platform Fees
                  </div>
                  <p className="text-xs text-gray-400">
                    Smart contract settlement executes directly peer-to-peer. Only gas costs apply.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-[#141822] border border-white/5 space-y-2">
                  <div className="text-blue-400 font-mono text-xs font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Instant USDC Settlement
                  </div>
                  <p className="text-xs text-gray-400">
                    No 14-day holding periods or bank wire delays. Payouts arrive in 12 seconds.
                  </p>
                </div>
              </div>

              <h3 className="text-lg font-bold text-white pt-4 border-t border-white/10">Standard Execution Flow</h3>
              <div className="space-y-3 font-mono text-xs">
                <div className="p-4 rounded-xl bg-[#141822] border border-white/5 flex items-center gap-4">
                  <span className="w-6 h-6 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">1</span>
                  <span className="text-gray-300"><strong className="text-white">Fund Escrow:</strong> Client deposits 100% of USDC bounty reward into Vault contract.</span>
                </div>
                <div className="p-4 rounded-xl bg-[#141822] border border-white/5 flex items-center gap-4">
                  <span className="w-6 h-6 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">2</span>
                  <span className="text-gray-300"><strong className="text-white">Submit Work:</strong> Contributor attaches GitHub PR / Figma proof to on-chain record.</span>
                </div>
                <div className="p-4 rounded-xl bg-[#141822] border border-white/5 flex items-center gap-4">
                  <span className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">3</span>
                  <span className="text-gray-300"><strong className="text-white">Auto-Release:</strong> Client verifies or AI oracle approves execution; USDC transfers instantly.</span>
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'escrow' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <span className="text-xs font-mono text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                VAULT SECURITY
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Deterministic Escrow Vaults
              </h1>
              <p className="text-gray-300 text-base leading-relaxed">
                When a bounty is created, USDC is transferred via ERC-20 `transferFrom` directly into an immutable Arc Earn escrow instance. Neither Arc Earn administrators nor external actors can withdraw locked funds.
              </p>

              <div className="p-5 rounded-2xl bg-[#0B0D13] border border-white/10 font-mono text-xs text-blue-300 overflow-x-auto">
                <div className="text-gray-500 mb-2">// Solidity Interface snippet</div>
                <pre>{`function lockBountyFunds(uint256 _bountyId, uint256 _amount) external {
    require(usdcToken.transferFrom(msg.sender, address(this), _amount), "Escrow failed");
    vaults[_bountyId] = Vault({
        amount: _amount,
        client: msg.sender,
        status: VaultStatus.LOCKED
    });
    emit EscrowCreated(_bountyId, _amount);
}`}</pre>
              </div>

              <h3 className="text-lg font-bold text-white pt-4">Timeout Protection</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                If a contributor submits completed deliverables and the client fails to review or respond within 7 days, an automated decentralized keeper triggers `autoRelease()`, transferring the locked USDC to the contributor.
              </p>
            </motion.div>
          )}

          {activeSection === 'reputation' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                ECONOMIC CONSENSUS
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Arc Earn Reputation
              </h1>
              <p className="text-gray-300 text-base leading-relaxed">
                Contributors build reputation by completing Arc Earn bounties on Arc testnet. Verified delivery history unlocks higher-tier listings while serving as an economic signal against missed deadlines or plagiarism.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-[#141822] border border-white/10">
                  <div className="text-xs font-mono text-gray-400">Tier 1 (Bronze)</div>
                  <div className="text-xl font-bold text-white mt-1">0 - 49 PTS</div>
                  <div className="text-[11px] text-gray-500 mt-1">Standard tasks up to $500</div>
                </div>
                <div className="p-4 rounded-2xl bg-[#141822] border border-blue-500/30 bg-blue-500/5">
                  <div className="text-xs font-mono text-blue-400">Tier 2 (Silver)</div>
                  <div className="text-xl font-bold text-white mt-1">50 - 89 PTS</div>
                  <div className="text-[11px] text-gray-400 mt-1">Verified bounties up to $2,500</div>
                </div>
                <div className="p-4 rounded-2xl bg-[#141822] border border-amber-500/30 bg-amber-500/5">
                  <div className="text-xs font-mono text-amber-400">Tier 3 (Gold)</div>
                  <div className="text-xl font-bold text-white mt-1">90+ PTS</div>
                  <div className="text-[11px] text-gray-400 mt-1">Unlimited enterprise RFPs</div>
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'disputes' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <span className="text-xs font-mono text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
                DECENTRALIZED JUSTICE
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Arc Earn Dispute Review
              </h1>
              <p className="text-gray-300 text-base leading-relaxed">
                In the event of a disagreement regarding deliverable quality, either party can open an Arc Earn dispute review backed by verified reputation jurors.
              </p>
              <div className="p-5 rounded-2xl bg-[#141822] border border-white/10 space-y-3 text-xs text-gray-300">
                <div className="flex items-center gap-2 font-bold text-white">
                  <Lock className="w-4 h-4 text-purple-400" /> Evidence Submission Window
                </div>
                <p className="text-gray-400">
                  Both client and contributor have 48 hours to upload cryptographic hashes of specifications and code commits. Jurors review anonymously and vote. Majority consensus unlocks the vault.
                </p>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
};
