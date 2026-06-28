import React from 'react';
import { motion } from 'motion/react';
import { AnimatedCounter } from './AnimatedCounter';
import { ArrowRight, Sparkles, ShieldCheck, Zap, Globe, Layers, CheckCircle2 } from 'lucide-react';
import { PageView } from '../types';

interface HeroProps {
  onNavigate: (view: PageView) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-center pt-8 pb-20 overflow-hidden">
      
      {/* Background Subtle Gradient Accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-blue-600/10 via-purple-600/5 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        
        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center pt-6">
          
          {/* RIGHT SIDE */}
          <div className="lg:col-span-7 order-2 lg:order-2 text-left space-y-8">
            
            {/* Arc Earn Pill Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#141822]/80 border border-blue-500/30 text-blue-300 text-xs font-mono shadow-[0_0_20px_rgba(59,130,246,0.15)] backdrop-blur-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
              <span>ARC EARN ON ARC TESTNET</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping ml-1" />
            </motion.div>

            {/* Massive Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              id="qupm7e"
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08]"
            >
              Turn Any Task Into <br />
              <span className="bg-gradient-to-r from-[#60A5FA] via-[#3B82F6] to-[#A78BFA] bg-clip-text text-transparent drop-shadow-[0_4px_25px_rgba(59,130,246,0.35)]">
                Instant USDC Rewards
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              id="z79suh"
              className="text-lg sm:text-xl text-gray-300 max-w-2xl font-normal leading-relaxed"
            >
              Create, fund and complete bounties on Arc. <br className="hidden sm:inline" />
              A stablecoin-native marketplace for internet work on Arc testnet.
            </motion.p>

            {/* Buttons Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                id="v7s6kn"
                onClick={() => onNavigate('explore')}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#2775CA] via-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold text-base shadow-[0_0_35px_rgba(39,117,202,0.5)] hover:shadow-[0_0_50px_rgba(39,117,202,0.7)] transition-all flex items-center gap-3 active:scale-[0.98] group"
              >
                <span>Start Earning</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                id="rfjzri"
                onClick={() => onNavigate('create')}
                className="px-8 py-4 rounded-2xl bg-[#10131A]/90 hover:bg-[#141822] text-gray-200 hover:text-white font-semibold text-base border border-white/10 hover:border-blue-500/40 backdrop-blur-xl transition-all flex items-center gap-2 active:scale-[0.98]"
              >
                <Zap className="w-4 h-4 text-[#60A5FA]" />
                <span>Create Bounty</span>
              </button>

              <button
                onClick={() => onNavigate('reputation')}
                className="px-6 py-4 rounded-2xl bg-transparent hover:bg-white/5 text-gray-400 hover:text-white font-medium text-sm transition-colors hidden sm:flex items-center gap-1.5"
              >
                <span>Reputation System</span>
              </button>
            </motion.div>

            {/* Micro Highlights */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-gray-400 font-mono"
            >
              <div className="flex items-center gap-2 bg-[#10131A]/40 p-2.5 rounded-xl border border-white/5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero Escrow Gas</span>
              </div>
              <div className="flex items-center gap-2 bg-[#10131A]/40 p-2.5 rounded-xl border border-white/5">
                <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Instant USDC Claim</span>
              </div>
              <div className="flex items-center gap-2 bg-[#10131A]/40 p-2.5 rounded-xl border border-white/5 col-span-2 sm:col-span-1">
                <Globe className="w-4 h-4 text-purple-400 shrink-0" />
                <span>Borderless Talent</span>
              </div>
            </motion.div>

          </div>

          {/* LEFT SIDE (Floating Futuristic Economic Activity Object) */}
          <div className="lg:col-span-5 order-1 lg:order-1 flex justify-center items-center relative">
            
            <div className="relative w-full max-w-[460px] aspect-square flex items-center justify-center">
              
              {/* Outer Glowing Orbit Ring */}
              <div className="absolute inset-4 rounded-full border border-blue-500/20 animate-[spin_40s_linear_infinite]" />
              <div className="absolute inset-12 rounded-full border border-purple-500/20 animate-[spin_30s_linear_infinite_reverse]" />
              
              {/* Radial Glow Blob */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#2775CA]/30 via-purple-600/20 to-blue-400/20 rounded-full blur-[90px] animate-pulse" />

              {/* FLOATING CENTRAL OBJECT */}
              <motion.div
                animate={{
                  y: [-12, 12, -12],
                  rotateX: [0, 5, 0],
                  rotateY: [0, -5, 0]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative z-10 w-64 sm:w-80 h-64 sm:h-80 rounded-3xl bg-gradient-to-br from-[#141822]/90 via-[#10131A]/95 to-[#0A0B0F]/90 p-1 border border-white/20 shadow-[0_20px_80px_rgba(39,117,202,0.45)] backdrop-blur-2xl flex flex-col items-center justify-center text-center overflow-hidden group"
              >
                {/* Inner glass highlight */}
                <div className="absolute -top-32 -left-32 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
                
                {/* ID requested by prompt */}
                <div 
                  id="q1q91f"
                  className="font-mono text-xs uppercase tracking-[0.25em] text-blue-400 font-bold mb-3 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/30"
                >
                  Economic Activity
                </div>

                {/* Big Glowing USDC Coin Mock */}
                <div className="relative my-4">
                  <div className="w-28 sm:w-32 h-28 sm:h-32 rounded-full bg-gradient-to-tr from-[#2775CA] to-[#60A5FA] flex items-center justify-center shadow-[0_0_50px_rgba(39,117,202,0.8)] border-4 border-white/20 relative">
                    <span className="text-4xl sm:text-5xl font-black text-white font-sans tracking-tighter">
                      $
                    </span>
                    <div className="absolute inset-0 rounded-full bg-white/20 blur-sm mix-blend-overlay" />
                  </div>
                  {/* Small orbiting satellite */}
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-6 rounded-full pointer-events-none"
                  >
                    <div className="w-8 h-8 rounded-xl bg-purple-600 border border-white/40 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.8)] absolute top-0 left-1/2 -translate-x-1/2 text-white font-bold text-xs">
                      ⚡
                    </div>
                  </motion.div>
                </div>

                <div className="text-2xl font-bold text-white tracking-tight mt-2 font-mono">
                  +1,240,000 <span className="text-[#60A5FA]">USDC</span>
                </div>
                <div className="text-xs text-gray-400 mt-1 flex items-center gap-1.5 font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Instant Settlement Active
                </div>

                {/* Bottom glass reflection */}
                <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-blue-500/10 to-transparent pointer-events-none" />
              </motion.div>

              {/* Floating Node Badge 1 */}
              <motion.div
                animate={{ y: [10, -10, 10], x: [-5, 5, -5] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-8 left-0 sm:-left-6 z-20 bg-[#10131A]/90 border border-white/15 p-3.5 rounded-2xl shadow-xl backdrop-blur-md flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold">
                  ✓
                </div>
                <div className="text-left">
                  <div className="text-[10px] text-gray-400 font-mono">BOUNTY CLAIMED</div>
                  <div className="text-sm font-bold text-white font-mono">+800 USDC</div>
                </div>
              </motion.div>

              {/* Floating Node Badge 2 */}
              <motion.div
                animate={{ y: [-8, 8, -8], x: [5, -5, 5] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 right-0 sm:-right-6 z-20 bg-[#10131A]/90 border border-white/15 p-3.5 rounded-2xl shadow-xl backdrop-blur-md flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                  <Layers className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] text-gray-400 font-mono">REPUTATION SCORE</div>
                  <div className="text-sm font-bold text-purple-300 font-mono">Tier 1 • Grandmaster</div>
                </div>
              </motion.div>

            </div>

          </div>

        </div>

        {/* STATISTICS ROW */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          id="4i7fw7"
          className="mt-20 pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8 rounded-3xl bg-[#10131A]/40 backdrop-blur-xl p-8 border border-white/5 shadow-2xl"
        >
          {/* Stat 1 */}
          <div className="text-center md:text-left flex flex-col justify-center px-4">
            <div className="text-sm font-mono tracking-widest text-gray-400 uppercase mb-2">Total Volume Distributed</div>
            <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-mono text-white tracking-tight flex items-center justify-center md:justify-start">
              <AnimatedCounter value={1240000} prefix="$" duration={1800} />
              <span className="text-lg font-bold text-[#60A5FA] ml-2 self-end mb-1">Paid</span>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="text-center md:text-left md:border-l border-white/10 flex flex-col justify-center px-4">
            <div className="text-sm font-mono tracking-widest text-gray-400 uppercase mb-2">Work Executed</div>
            <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-mono text-white tracking-tight flex items-center justify-center md:justify-start">
              <AnimatedCounter value={12845} duration={2000} />
              <span className="text-lg font-bold text-emerald-400 ml-2 self-end mb-1">Tasks Completed</span>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="text-center md:text-left md:border-l border-white/10 flex flex-col justify-center px-4">
            <div className="text-sm font-mono tracking-widest text-gray-400 uppercase mb-2">Network Contributors</div>
            <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-mono text-white tracking-tight flex items-center justify-center md:justify-start">
              <AnimatedCounter value={4812} duration={2200} />
              <span className="text-lg font-bold text-purple-400 ml-2 self-end mb-1">Active Earners</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
