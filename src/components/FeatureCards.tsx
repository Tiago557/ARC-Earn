import React from 'react';
import { motion } from 'motion/react';
import { Coins, Zap, Shield, Globe2, ArrowUpRight } from 'lucide-react';
import { PageView } from '../types';

interface FeatureCardsProps {
  onNavigate: (view: PageView) => void;
}

export const FeatureCards: React.FC<FeatureCardsProps> = ({ onNavigate }) => {
  const features = [
    {
      id: 'g0bmuh',
      title: 'Fund With USDC',
      subtitle: 'Native Stablecoin Escrow',
      description: 'Lock bounty rewards directly in USDC. Contributors see guaranteed dollar yields without crypto volatility risks or banking delays.',
      icon: Coins,
      gradient: 'from-[#2775CA]/20 to-blue-600/10',
      accentColor: 'text-[#60A5FA]',
      borderColor: 'group-hover:border-[#2775CA]/60',
      tag: 'Zero Volatility',
      view: 'create' as PageView
    },
    {
      id: 'jrt9n3',
      title: 'Instant Settlement',
      subtitle: 'Non-Custodial Payouts',
      description: 'Upon task verification, funds transfer from escrow to the earner’s wallet in under 2 seconds. No Net-30 invoices, no platform hold times.',
      icon: Zap,
      gradient: 'from-emerald-500/20 to-teal-600/10',
      accentColor: 'text-emerald-400',
      borderColor: 'group-hover:border-emerald-500/60',
      tag: '< 2s Payout',
      view: 'explore' as PageView
    },
    {
      id: 'g1a0qd',
      title: 'Earn Reputation',
      subtitle: 'On-Chain Credit Ledger',
      description: 'Build permanent economic identity. Every completed task indexes your reliability score, unlocking VIP bounty tiers and higher payout multipliers.',
      icon: Shield,
      gradient: 'from-purple-500/20 to-indigo-600/10',
      accentColor: 'text-purple-400',
      borderColor: 'group-hover:border-purple-500/60',
      tag: 'Arc Score Tier',
      view: 'reputation' as PageView
    },
    {
      id: '13fefw',
      title: 'Global Talent Marketplace',
      subtitle: 'Permissionless Work',
      description: 'Connect Arc Earn bounty creators with auditors, designers, developers, and AI researchers across 140+ countries. No middlemen or predatory 20% fees.',
      icon: Globe2,
      gradient: 'from-blue-500/20 to-cyan-600/10',
      accentColor: 'text-cyan-400',
      borderColor: 'group-hover:border-cyan-500/60',
      tag: '0% Platform Fee',
      view: 'explore' as PageView
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-[#0A0B0F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-blue-400 bg-blue-500/10 px-4 py-1.5 rounded-full border border-blue-500/20">
            Why Arc Earn
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4">
            Designed for the <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Future of Work</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg mt-4 leading-relaxed">
            Eliminating legacy freelancing friction with Arc Earn escrow, Arc testnet settlement, and programmable USDC liquidity.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.01 }}
                onClick={() => onNavigate(feat.view)}
                className={`group relative rounded-3xl p-8 bg-[#10131A] border border-white/10 ${feat.borderColor} transition-all duration-300 shadow-2xl overflow-hidden cursor-pointer flex flex-col justify-between min-h-[280px]`}
              >
                {/* Background Glow */}
                <div className={`absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gradient-to-br ${feat.gradient} blur-3xl group-hover:opacity-100 opacity-60 transition-opacity pointer-events-none`} />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                      <Icon className={`w-7 h-7 ${feat.accentColor}`} />
                    </div>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300">
                      {feat.tag}
                    </span>
                  </div>

                  <div className="text-xs font-mono tracking-widest uppercase text-gray-500 mb-1">
                    {feat.subtitle}
                  </div>

                  <h3 id={feat.id} className="text-2xl font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">
                    {feat.title}
                  </h3>

                  <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                    {feat.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-gray-400 group-hover:text-white transition-colors">
                  <span>Explore capability</span>
                  <div className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-blue-500 flex items-center justify-center text-gray-400 group-hover:text-white transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
