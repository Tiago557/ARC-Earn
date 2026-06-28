import React, { useState } from 'react';
import { Bounty, PageView } from './types';
import { MOCK_BOUNTIES } from './mockData';
import { useAccount } from 'wagmi';
import { useConnectModal } from '@rainbow-me/rainbowkit';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeatureCards } from './components/FeatureCards';
import { ExploreBounties } from './components/ExploreBounties';
import { CreateBounty } from './components/CreateBounty';
import { BountyDetails } from './components/BountyDetails';
import { LeaderboardView } from './components/LeaderboardView';
import { ReputationView } from './components/ReputationView';
import { DashboardView } from './components/DashboardView';
import { UserProfileView } from './components/UserProfileView';
import { DocsView } from './components/DocsView';
import { WalletModal } from './components/WalletModal';
import { GradientBackground } from './components/GradientBackground';
import { Disc, ShieldCheck, ArrowUpRight, Github, Twitter, MessageSquare, Sparkles } from 'lucide-react';
import { useBounties } from '../hooks/useArcEarn';

export default function App() {
  const [currentView, setCurrentView] = useState<PageView>('home');
  const [selectedBounty, setSelectedBounty] = useState<Bounty | null>(null);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState<boolean>(false);
  const { isConnected } = useAccount();
  const { openConnectModal } = useConnectModal();
  const { data: loadedBounties = MOCK_BOUNTIES } = useBounties();
  const bounties = loadedBounties;

  const openWallet = () => {
    setIsWalletModalOpen(true);
    openConnectModal?.();
  };

  const handleBountyCreated = (_newBounty: Bounty) => {
    setCurrentView('explore');
  };

  const handleSelectBounty = (bounty: Bounty) => {
    setSelectedBounty(bounty);
  };

  return (
    <div className="min-h-screen bg-[#0A0B0F] text-white selection:bg-[#2775CA] selection:text-white relative flex flex-col justify-between font-sans overflow-x-hidden">
      
      {/* Dynamic Background */}
      <GradientBackground />

      {/* Main Container */}
      <div className="relative z-10 flex-1 flex flex-col">
        
        {/* Navigation */}
        <Navbar
          currentView={currentView}
          onNavigate={setCurrentView}
          isConnected={isConnected}
          onOpenWalletModal={openWallet}
        />

        {/* Page Views */}
        <main className="flex-1">
          {currentView === 'home' && (
            <>
              <Hero onNavigate={setCurrentView} />
              <FeatureCards onNavigate={setCurrentView} />
              
              {/* Teaser CTA */}
              <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center border-t border-white/10 mt-12 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 font-mono text-xs">
                  <Sparkles className="w-3.5 h-3.5" /> LIQUID SETTLEMENT ENGINE
                </div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  Stop Chasing Invoices.<br />Start Executing Escrow.
                </h2>
                <p className="text-gray-400 text-base max-w-2xl mx-auto">
                  Join 1,840+ verified engineers and creators earning native USDC with 0% platform extraction fees.
                </p>
                <div className="pt-4 flex flex-wrap justify-center gap-4">
                  <button
                    onClick={() => setCurrentView('explore')}
                    className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#2775CA] to-blue-500 text-white font-bold shadow-lg shadow-blue-500/25 hover:brightness-110 transition-all font-mono text-sm"
                  >
                    Browse Open Escrows →
                  </button>
                  <button
                    onClick={() => setCurrentView('create')}
                    className="px-8 py-4 rounded-2xl bg-[#141822] border border-white/10 text-gray-300 font-bold hover:bg-white/5 transition-all font-mono text-sm"
                  >
                    Fund New RFP
                  </button>
                </div>
              </section>
            </>
          )}

          {currentView === 'explore' && (
            <ExploreBounties
              bounties={bounties}
              onSelectBounty={handleSelectBounty}
            />
          )}

          {currentView === 'create' && (
            <CreateBounty
              onBountyCreated={handleBountyCreated}
              isConnected={isConnected}
              onOpenWallet={openWallet}
            />
          )}

          {currentView === 'leaderboard' && (
            <LeaderboardView onNavigate={setCurrentView} />
          )}

          {currentView === 'reputation' && (
            <ReputationView onNavigate={setCurrentView} />
          )}

          {currentView === 'dashboard' && (
            <DashboardView
              bounties={bounties}
              onSelectBounty={handleSelectBounty}
              onNavigate={setCurrentView}
            />
          )}

          {currentView === 'profile' && (
            <UserProfileView onNavigate={setCurrentView} />
          )}

          {currentView === 'docs' && (
            <DocsView onNavigate={setCurrentView} />
          )}
        </main>

        {/* Global Footer */}
        <footer className="border-t border-white/10 bg-[#07080C] py-16 px-4 sm:px-6 lg:px-8 mt-20 relative z-10">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
            
            <div className="space-y-4 md:col-span-1">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#2775CA] to-blue-400 flex items-center justify-center shadow-lg shadow-blue-500/20">
                  <Disc className="w-5 h-5 text-white animate-spin" style={{ animationDuration: '10s' }} />
                </div>
                <span className="font-extrabold text-xl tracking-tight text-white flex items-center gap-1">
                  Arc<span className="text-[#60A5FA]">Earn</span>
                </span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Deterministic escrow settlement for Web3 engineers, designers, and auditors. 100% USDC collateralized.
              </p>
              <div className="flex items-center gap-3 text-gray-400 pt-2">
                <a href="#github" className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center hover:text-white hover:border-white/20 transition-all"><Github className="w-4 h-4" /></a>
                <a href="#twitter" className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center hover:text-[#60A5FA] hover:border-blue-500/30 transition-all"><Twitter className="w-4 h-4" /></a>
                <a href="#discord" className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center hover:text-indigo-400 hover:border-indigo-500/30 transition-all"><MessageSquare className="w-4 h-4" /></a>
              </div>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="text-gray-500 uppercase tracking-wider text-[10px] font-bold">Marketplace</div>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => setCurrentView('explore')} className="hover:text-white transition-colors">Explore Bounties</button></li>
                <li><button onClick={() => setCurrentView('create')} className="hover:text-white transition-colors">Create Escrow</button></li>
                <li><button onClick={() => setCurrentView('leaderboard')} className="hover:text-white transition-colors">Leaderboard</button></li>
                <li><button onClick={() => setCurrentView('reputation')} className="hover:text-white transition-colors">Arc Reputation Tiers</button></li>
              </ul>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="text-gray-500 uppercase tracking-wider text-[10px] font-bold">Arc Earn</div>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => setCurrentView('docs')} className="hover:text-white transition-colors">Documentation</button></li>
                <li><a href="#audits" className="hover:text-white transition-colors flex items-center gap-1">Security Audits <ArrowUpRight className="w-3 h-3" /></a></li>
                <li><a href="#arc-testnet" className="hover:text-white transition-colors flex items-center gap-1">Arc Testnet <ArrowUpRight className="w-3 h-3" /></a></li>
                <li><a href="#disputes" className="hover:text-white transition-colors flex items-center gap-1">Dispute Review <ArrowUpRight className="w-3 h-3" /></a></li>
              </ul>
            </div>

            <div className="space-y-4 p-5 rounded-2xl bg-[#10131A] border border-white/10 text-xs">
              <div className="flex items-center justify-between font-mono">
                <span className="text-gray-400">TVL Locked:</span>
                <span className="font-bold text-emerald-400">$1,429,500 USDC</span>
              </div>
              <div className="flex items-center justify-between font-mono">
                <span className="text-gray-400">Escrow Vaults:</span>
                <span className="font-bold text-blue-400">184 Active</span>
              </div>
              <div className="pt-3 border-t border-white/10 flex items-center gap-2 text-[11px] text-gray-500">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" /> Arc Earn escrow verified
              </div>
            </div>

          </div>

          <div className="max-w-7xl mx-auto pt-10 mt-10 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-600">
            <div>© 2026 Arc Earn • All deterministic vaults immutable on Arc testnet.</div>
            <div className="flex gap-6">
              <a href="#privacy" className="hover:text-gray-400">Privacy</a>
              <a href="#terms" className="hover:text-gray-400">Terms of Escrow</a>
              <a href="#status" className="hover:text-emerald-400 flex items-center gap-1">● System Normal</a>
            </div>
          </div>
        </footer>

      </div>

      {/* Bounty Details Modal */}
      <BountyDetails
        bounty={selectedBounty}
        onClose={() => setSelectedBounty(null)}
        isConnected={isConnected}
        onOpenWallet={openWallet}
      />

      {/* Wallet Connection Modal */}
      <WalletModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
        isConnected={isConnected}
        onConnect={() => openConnectModal?.()}
        onDisconnect={() => undefined}
      />

    </div>
  );
}
