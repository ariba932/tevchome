import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
        {/* Animated Background Glow - Gold/Warm Tone */}
        <div className="absolute inset-0 bg-gradient-to-tr from-gold-400/30 via-gold-200/20 to-transparent blur-[60px] rounded-full animate-pulse-slow pointer-events-none" />
        
        {/* Main Logo Image */}
        <img 
            src="images/logo.png" 
            alt="TEVC Concepts" 
            className="relative z-10 w-full h-full object-contain drop-shadow-2xl transition-all duration-500 ease-out 
                       transform hover:scale-110 hover:-rotate-2 hover:drop-shadow-[0_20px_40px_rgba(212,175,55,0.6)] 
                       hover:brightness-105 cursor-pointer will-change-transform"
        />
    </div>
  );
};
