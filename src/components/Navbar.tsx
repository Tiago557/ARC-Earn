import React, { useState } from 'react';
import { PageView } from '../types';
import { Sparkles, Wallet, Menu, X, Disc, ShieldCheck, ChevronRight, Moon, Sun } from 'lucide-react';
import { CURRENT_USER } from '../mockData';
import { motion, AnimatePresence } from 'motion/react';
import { useAccount } from 'wagmi';
import { shortAddress } from '../../lib/web3/mappers';

interface NavbarProps {
  currentView: PageView;
  onNavigate: (view: PageView) => void;
  isConnected: boolean;
  onOpenWalletModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  isConnected,
  onOpenWalletModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const { address } = useAccount();

  const navItems: { label: string; view: PageView; badge?: string }[] = [
    { label: 'Explore', view: 'explore' },
    { label: 'Create Bounty', view: 'create', badge: 'USDC' },
    { label: 'Leaderboard', view: 'leaderboard' },
    { label: 'Reputation', view: 'reputation' },
    { label: 'Dashboard', view: 'dashboard' },
    { label: 'Docs', view: 'docs' },
  ];

  const handleNavClick = (view: PageView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0A0B0F]/80 backdrop-blur-xl transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* LOGO */}
          <div className="flex items-center gap-8">
            <button 
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 group text-left focus:outline-none"
            >
              <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#2775CA] via-blue-500 to-purple-600 p-[1.5px] shadow-[0_0_25px_rgba(39,117,202,0.4)] group-hover:shadow-[0_0_35px_rgba(39,117,202,0.6)] transition-all">
                <div className="w-full h-full bg-[#0A0B0F] rounded-[14.5px] flex items-center justify-center">
                  <Disc className="w-6 h-6 text-[#60A5FA] animate-spin [animation-duration:12s]" />
                </div>
              </div>
              <div>
                <span 
                  id="7fk0ls" 
                  className="font-bold tracking-tight text-xl text-white block font-sans"
                >
                  ARC EARN
                </span>
                <span className="text-[10px] font-mono tracking-widest text-[#60A5FA] uppercase block">
                  Stablecoin Native
                </span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1 bg-[#10131A]/60 p-1.5 rounded-2xl border border-white/5">
              {navItems.map((item) => {
                const isActive = currentView === item.view;
                return (
                  <button
                    key={item.view}
                    onClick={() => handleNavClick(item.view)}
                    className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                      isActive 
                        ? 'text-white bg-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.5)] border border-white/10 font-semibold' 
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#2775CA]/20 text-[#60A5FA] border border-[#2775CA]/40 uppercase font-bold">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Side Controls */}
          <div className="flex items-center gap-3">
            
            {/* Theme Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all hidden sm:flex items-center justify-center"
              title="Toggle theme appearance"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-400" />}
            </button>

            {/* Connect Wallet Button */}
            <button
              onClick={onOpenWalletModal}
              className={`relative group px-5 py-2.5 rounded-xl font-medium text-sm transition-all flex items-center gap-2.5 shadow-lg overflow-hidden active:scale-[0.98] ${
                isConnected
                  ? 'bg-[#10131A] border border-blue-500/30 text-white hover:border-blue-500/60 shadow-[0_0_20px_rgba(59,130,246,0.15)]'
                  : 'bg-gradient-to-r from-[#2775CA] via-blue-600 to-blue-500 text-white hover:from-blue-500 hover:to-blue-400 shadow-[0_4px_25px_rgba(39,117,202,0.4)]'
              }`}
            >
              {isConnected ? (
                <>
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <img src={CURRENT_USER.avatar} alt="User" className="w-5 h-5 rounded-full object-cover border border-blue-400" />
                  <span className="font-mono text-xs">{address ? shortAddress(address) : CURRENT_USER.address}</span>
                  <span className="hidden lg:inline-flex items-center gap-1 text-[11px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full border border-blue-500/30">
                    <Sparkles className="w-3 h-3" />
                    92 REP
                  </span>
                </>
              ) : (
                <>
                  <Wallet className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                  <span>Connect Wallet</span>
                </>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white focus:outline-none"
              aria-label="Toggle Navigation Drawer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-white/10 bg-[#0A0B0F]/95 backdrop-blur-2xl overflow-hidden px-4 py-6 space-y-2 sticky top-20 z-30 shadow-2xl"
          >
            {navItems.map((item) => {
              const isActive = currentView === item.view;
              return (
                <button
                  key={item.view}
                  onClick={() => handleNavClick(item.view)}
                  className={`w-full text-left px-4 py-3 rounded-xl font-medium text-base transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600/20 to-transparent text-white border-l-4 border-blue-500 font-semibold'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#2775CA]/20 text-[#60A5FA] border border-[#2775CA]/40 uppercase font-bold">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-500" />
                </button>
              );
            })}

            <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between px-2">
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Arc testnet escrow ready</span>
              </div>
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 rounded-lg bg-white/5 text-gray-300"
              >
                {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-400" />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
