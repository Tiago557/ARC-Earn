import React from 'react';
import { LucideIcon, FolderSearch } from 'lucide-react';
import { motion } from 'motion/react';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon = FolderSearch,
  title,
  description,
  actionLabel,
  onAction,
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full py-16 px-6 rounded-2xl border border-white/10 bg-[#10131A]/40 backdrop-blur-md flex flex-col items-center justify-center text-center my-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]"
    >
      <div className="w-16 h-16 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4 shadow-[0_0_25px_rgba(59,130,246,0.15)]">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-semibold text-white tracking-tight mb-2">{title}</h3>
      <p className="text-sm text-gray-400 max-w-md leading-relaxed mb-6">{description}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white text-sm font-medium transition-all shadow-[0_4px_20px_rgba(59,130,246,0.3)] hover:shadow-[0_6px_25px_rgba(59,130,246,0.5)] active:scale-[0.98]"
        >
          {actionLabel}
        </button>
      )}
    </motion.div>
  );
};
