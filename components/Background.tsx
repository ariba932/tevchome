import React, { useEffect, useState } from 'react';

export const Background: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse position from center of screen (-1 to 1)
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      
      // Use requestAnimationFrame for smoother performance
      requestAnimationFrame(() => {
        setMousePos({ x, y });
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-offwhite">
      {/* Radial Gradient Center Highlight 
          Moves slightly with the mouse (parallax foreground feeling)
      */}
      <div 
        className="absolute top-1/2 left-1/2 w-[1000px] h-[1000px] bg-gradient-to-br from-gold-100/30 to-transparent rounded-full blur-[100px] transition-transform duration-100 ease-out"
        style={{ 
          transform: `translate(calc(-50% + ${mousePos.x * 20}px), calc(-50% + ${mousePos.y * 20}px))` 
        }}
      />

      {/* Symmetric Grid Lines 
          Moves opposite to mouse (background feeling)
      */}
      <svg 
        className="absolute inset-0 w-full h-full opacity-[0.07] transition-transform duration-100 ease-out origin-center" 
        width="100%" 
        height="100%" 
        xmlns="http://www.w3.org/2000/svg"
        style={{
            transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -15}px) scale(1.1)` // Scale up to cover edges during movement
        }}
      >
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="black" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      
      {/* Angled Large Symmetric Lines 
          Moves opposite to mouse but at different speed (mid-ground feeling)
      */}
      <div 
        className="absolute inset-0 transition-transform duration-100 ease-out origin-center"
        style={{
            transform: `translate(${mousePos.x * -30}px, ${mousePos.y * -30}px) scale(1.1)`
        }}
      >
          <div className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-gray-300 to-transparent opacity-20"></div>
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-300 to-transparent opacity-20"></div>
          
          {/* Diagonals */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[1px] bg-gold-400/10 rotate-45 transform"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[1px] bg-gold-400/10 -rotate-45 transform"></div>
      </div>
    </div>
  );
};