import React from "react";

interface NorthstarLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export const NorthstarLogo: React.FC<NorthstarLogoProps> = ({
  className = "",
  size = "md",
  showText = true
}) => {
  const symbolSize = size === "sm" ? 34 : size === "lg" ? 54 : 42;

  return (
    <div className={`flex items-center gap-2 sm:gap-3.5 select-none min-w-0 ${className}`}>
      {/* Geometric Northstar Symbol */}
      <div className="relative shrink-0 flex items-center justify-center">
        {/* Subtle ambient backglow on logo */}
        <div className="absolute inset-0 bg-[#D6B46A]/20 rounded-full blur-md" aria-hidden="true" />
        
        <svg
          width={symbolSize}
          height={symbolSize}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`relative z-10 transition-transform duration-500 hover:rotate-45 ${
            size === "md" ? "w-8 h-8 sm:w-[42px] sm:h-[42px]" : ""
          }`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="logoGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="30%" stopColor="#FDE096" />
              <stop offset="70%" stopColor="#D6B46A" />
              <stop offset="100%" stopColor="#997732" />
            </linearGradient>
            <linearGradient id="logoVioletGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E0E7FF" />
              <stop offset="40%" stopColor="#C4B5FD" />
              <stop offset="80%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#4C1D95" />
            </linearGradient>
            <radialGradient id="logoCoreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D6B46A" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#08080B" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Ambient Ring Guides */}
          <circle cx="32" cy="32" r="29" stroke="#D6B46A" strokeWidth="0.8" strokeOpacity="0.35" strokeDasharray="3 3" />
          <circle cx="32" cy="32" r="21" stroke="#8B5CF6" strokeWidth="0.6" strokeOpacity="0.45" />
          <circle cx="32" cy="32" r="16" fill="url(#logoCoreGlow)" />

          {/* Diagonal Arms (Electric Violet) */}
          <polygon
            points="32,22 34.5,29.5 42,32 34.5,34.5 32,42 29.5,34.5 22,32 29.5,29.5"
            fill="url(#logoVioletGrad)"
            opacity="0.95"
            transform="rotate(45 32 32)"
          />

          {/* Cardinal Northstar Faceted Arms (Metallic Gold) */}
          {/* North */}
          <polygon points="32,5 35,27.5 32,32" fill="url(#logoGoldGrad)" />
          <polygon points="32,5 29,27.5 32,32" fill="#997732" />
          {/* South */}
          <polygon points="32,59 35,36.5 32,32" fill="#997732" />
          <polygon points="32,59 29,36.5 32,32" fill="url(#logoGoldGrad)" />
          {/* East */}
          <polygon points="59,32 36.5,29 32,32" fill="url(#logoGoldGrad)" />
          <polygon points="59,32 36.5,35 32,32" fill="#997732" />
          {/* West */}
          <polygon points="5,32 27.5,29 32,32" fill="#997732" />
          <polygon points="5,32 27.5,35 32,32" fill="url(#logoGoldGrad)" />

          {/* Center Radiant Core */}
          <circle cx="32" cy="32" r="3.2" fill="#FFFFFF" />
          <circle cx="32" cy="32" r="1.6" fill="#D6B46A" />
        </svg>
      </div>

      {/* Brand Typography with Enhanced Contrast & Visibility */}
      {showText && (
        <div className="flex flex-col text-left shrink-0">
          <div className="flex items-center gap-1 sm:gap-2">
            <span className="font-['Space_Grotesk',sans-serif] font-black tracking-tight sm:tracking-wider text-white text-[11.5px] sm:text-sm lg:text-sm xl:text-base drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)] whitespace-nowrap">
              INFINITE NORTHSTAR
            </span>
            <span className="text-[8.5px] sm:text-xs font-black px-1 sm:px-2 py-0.5 rounded-md bg-gradient-to-r from-[#D6B46A]/25 to-[#FDE096]/20 text-[#FDE096] border border-[#D6B46A]/50 shadow-[0_0_12px_rgba(214,180,106,0.25)] shrink-0">
              MH17
            </span>
          </div>
          <span className="text-[7.5px] sm:text-[10px] font-bold tracking-[0.09em] sm:tracking-[0.2em] text-[#C4B5FD] uppercase mt-0.5 whitespace-nowrap">
            AI • Software • Automation • IT
          </span>
        </div>
      )}
    </div>
  );
};
