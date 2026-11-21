import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "gold" | "violet" | "default";
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "gold",
  className = ""
}) => {
  const variantStyles = {
    gold: "bg-[#D6B46A]/10 text-[#E8D5A5] border-[#D6B46A]/30 shadow-[0_0_12px_rgba(214,180,106,0.1)]",
    violet: "bg-[#8B5CF6]/15 text-[#C4B5FD] border-[#8B5CF6]/35 shadow-[0_0_12px_rgba(139,92,246,0.15)]",
    default: "bg-[#1C1C23] text-[#A1A1AA] border-white/10"
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border backdrop-blur-md transition-colors ${variantStyles[variant]} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
      {children}
    </span>
  );
};
