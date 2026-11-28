import React from "react";

export const BackgroundTexture: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
      {/* Architectural Grid overlay with edge fade */}
      <div 
        className="absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_20%,#000_70%,transparent_100%)]" 
      />

      {/* Hero Edge Concentric Radial Contours (SVG) */}
      <svg
        className="absolute -top-40 right-[-15%] w-[850px] h-[850px] opacity-[0.25]"
        viewBox="0 0 800 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="400" cy="400" r="140" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="400" cy="400" r="220" stroke="rgba(255, 255, 255, 0.09)" strokeWidth="1" />
        <circle cx="400" cy="400" r="300" stroke="rgba(255, 255, 255, 0.06)" strokeWidth="1" strokeDasharray="3 7" />
        <circle cx="400" cy="400" r="380" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="1" />
        <line x1="400" y1="20" x2="400" y2="780" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="1" strokeDasharray="2 4" />
        <line x1="20" y1="400" x2="780" y2="400" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="1" strokeDasharray="2 4" />
      </svg>

      <svg
        className="absolute top-[35%] -left-[20%] w-[900px] h-[900px] opacity-[0.2]"
        viewBox="0 0 900 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="450" cy="450" r="160" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" strokeDasharray="5 7" />
        <circle cx="450" cy="450" r="260" stroke="rgba(255, 255, 255, 0.07)" strokeWidth="1" />
        <circle cx="450" cy="450" r="360" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" strokeDasharray="4 8" />
        <circle cx="450" cy="450" r="440" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1" />
      </svg>

      {/* Ambient Top Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[380px] bg-gradient-to-b from-white/[0.035] via-transparent to-transparent blur-3xl" />
    </div>
  );
};
