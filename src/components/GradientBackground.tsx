import React from 'react';

export const GradientBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Top Left Blue Glow */}
      <div className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] rounded-full bg-blue-600/15 blur-[140px] animate-pulse" />
      
      {/* Center Purple Glow */}
      <div className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[800px] h-[500px] rounded-full bg-purple-600/10 blur-[160px]" />
      
      {/* Bottom Right Cyan/USDC Glow */}
      <div className="absolute -bottom-[20%] -right-[10%] w-[700px] h-[700px] rounded-full bg-[#2775CA]/15 blur-[150px]" />

      {/* Subtle grid texture overlay */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
      />
    </div>
  );
};
