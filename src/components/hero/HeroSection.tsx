import React from "react";
import { HeroCanvas } from "./HeroCanvas";
import { BRAND_CONFIG } from "../../data/config";
import { 
  Sparkles, 
  ArrowRight, 
  Bot, 
  Code2, 
  Cpu, 
  Database, 
  Cloud, 
  FileSpreadsheet, 
  ShieldCheck, 
  MessageSquare,
  Activity
} from "lucide-react";

interface HeroSectionProps {
  onOpenContact: (prefilledService?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenContact }) => {
  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(BRAND_CONFIG.whatsappDefaultMessage)}`;

  const floatingChips = [
    { label: "Agentic AI & Multi-Agent Graphs", icon: Bot, glow: "border-[#8B5CF6]/40 text-[#C4B5FD] bg-[#8B5CF6]/15 shadow-[0_0_15px_rgba(139,92,246,0.25)]" },
    { label: "Full-Stack Software & SaaS", icon: Code2, glow: "border-[#D6B46A]/40 text-[#FDE096] bg-[#D6B46A]/15 shadow-[0_0_15px_rgba(214,180,106,0.25)]" },
    { label: "Intelligent Workflow Automation", icon: Cpu, glow: "border-cyan-400/40 text-cyan-300 bg-cyan-500/15 shadow-[0_0_15px_rgba(56,189,248,0.25)]" },
    { label: "PostgreSQL & Vector Databases", icon: Database, glow: "border-emerald-400/40 text-emerald-300 bg-emerald-500/15 shadow-[0_0_15px_rgba(16,185,129,0.25)]" },
    { label: "DevOps & Cloud Deployment", icon: Cloud, glow: "border-purple-400/40 text-purple-300 bg-purple-500/15 shadow-[0_0_15px_rgba(168,85,247,0.25)]" },
    { label: "Advanced Excel VBA & Power BI", icon: FileSpreadsheet, glow: "border-amber-400/40 text-amber-300 bg-amber-500/15 shadow-[0_0_15px_rgba(245,158,11,0.25)]" },
    { label: "Application Security & QA", icon: ShieldCheck, glow: "border-rose-400/40 text-rose-300 bg-rose-500/15 shadow-[0_0_20px_rgba(244,63,94,0.25)]" }
  ];

  return (
    <section 
      id="hero" 
      className="relative min-h-[90svh] sm:min-h-[95vh] flex items-center justify-center pt-24 sm:pt-36 pb-14 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Interactive Multi-color Constellation & Nebula Canvas */}
      <HeroCanvas />

      {/* ========================================================
          MOBILE-EXCLUSIVE CSS BACKGROUND COMPONENT (360px - 640px)
          Tailored specifically for vertical smartphone aspect ratios
         ======================================================== */}
      <div 
        className="sm:hidden absolute inset-0 pointer-events-none overflow-hidden -z-10" 
        aria-hidden="true"
      >
        {/* Mobile Upper Radiant Multi-color Nebula Aura (Centered behind headline) */}
        <div 
          className="absolute top-[28%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[330px] h-[330px] rounded-full bg-gradient-to-tr from-[#8B5CF6]/35 via-[#D6B46A]/28 to-[#38BDF8]/25 blur-[65px] animate-pulse" 
        />
        
        {/* Mobile Lower Cosmic Depth Glow (Centered behind CTAs and North Star) */}
        <div 
          className="absolute top-[65%] left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full bg-gradient-to-bl from-[#F43F5E]/22 via-[#A855F7]/25 to-[#38BDF8]/18 blur-[60px]" 
        />

        {/* Mobile Technological Micro-Grid Overlay for Luxury Dimension */}
        <div 
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(214,180,106,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(139,92,246,0.06)_1px,transparent_1px)] bg-[size:24px_24px] opacity-75" 
        />
      </div>

      {/* ========================================================
          DESKTOP / TABLET WIDESCREEN BACKGROUND COMPONENT
         ======================================================== */}
      <div 
        className="hidden sm:block absolute inset-0 pointer-events-none overflow-hidden -z-10" 
        aria-hidden="true"
      >
        <div 
          className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-[#8B5CF6]/25 via-[#38BDF8]/15 to-transparent rounded-full blur-[130px] animate-aurora-1" 
        />
        <div 
          className="absolute top-1/3 right-1/4 translate-x-1/3 w-[600px] h-[600px] bg-gradient-to-bl from-[#D6B46A]/25 via-[#F43F5E]/18 to-transparent rounded-full blur-[140px] animate-aurora-2" 
        />
      </div>

      <div className="max-w-6xl mx-auto text-center relative z-10 w-full">
        {/* Domain Badge (The Company Name is anchored prominently in the Header) */}
        <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-[#12121A]/85 border border-[#D6B46A]/35 backdrop-blur-xl mb-5 sm:mb-6 shadow-[0_0_20px_rgba(214,180,106,0.15)] animate-in fade-in duration-500">
          <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-emerald-400 animate-live-dot shrink-0" />
          <span className="text-[10px] sm:text-xs font-bold text-white tracking-wide text-center">
            AI • Software • Automation • IT Infrastructure • Engineering
          </span>
          <span className="text-white/20 hidden md:inline">•</span>
          <span className="text-[10px] sm:text-xs font-semibold text-[#FDE096] hidden md:inline">
            Directed by {BRAND_CONFIG.founderName}
          </span>
        </div>

        {/* Master Headline - Focused on Vision & Engineering */}
        <h1 className="text-3xl xs:text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight leading-[1.12] sm:leading-[1.08] mb-4 sm:mb-6">
          <span className="block text-white drop-shadow-[0_4px_25px_rgba(255,255,255,0.15)]">
            Navigate the Future.
          </span>
          <span className="block text-luxury-gradient drop-shadow-[0_4px_30px_rgba(214,180,106,0.35)]">
            Build Beyond Limits.
          </span>
        </h1>

        {/* Supporting Headline */}
        <p className="text-base sm:text-2xl font-bold text-[#E8D5A5] mb-3 sm:mb-5 max-w-3xl mx-auto tracking-wide leading-snug drop-shadow-md px-1">
          AI, Software Engineering, Automation, IT and Digital Technology Solutions — Designed Around Your Ideas.
        </p>

        {/* Narrative Description */}
        <p className="text-xs sm:text-base text-[#D1D5DB] max-w-2xl mx-auto leading-relaxed mb-7 sm:mb-9 px-2">
          {BRAND_CONFIG.brandStatement}
        </p>

        {/* Call to Action Buttons (Full-width clean stack on mobile, horizontal row on desktop) */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 mb-10 sm:mb-14 max-w-md sm:max-w-none mx-auto">
          {/* Explore Capabilities */}
          <a
            href="#services"
            className="flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl text-xs sm:text-sm font-extrabold text-[#08080B] bg-gradient-to-r from-[#FFF9ED] via-[#FDE096] via-[#D6B46A] to-[#B88A3B] hover:brightness-110 active:scale-95 transition-all shadow-[0_0_30px_rgba(214,180,106,0.45)] cursor-pointer"
          >
            <span>Explore 64+ Capabilities</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          {/* Start a Project Modal Trigger */}
          <button
            onClick={() => onOpenContact()}
            className="flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#12121A]/90 hover:bg-[#1C1C28] border border-[#D6B46A]/40 hover:border-[#D6B46A] active:scale-95 transition-all shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_20px_rgba(214,180,106,0.2)] cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#FDE096]" />
            <span>Start a Project</span>
          </button>

          {/* Discuss on WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl text-xs sm:text-sm font-bold text-[#C4B5FD] bg-[#8B5CF6]/20 hover:bg-[#8B5CF6]/30 border border-[#8B5CF6]/50 active:scale-95 transition-all shadow-[0_0_20px_rgba(139,92,246,0.25)]"
          >
            <MessageSquare className="w-4 h-4 text-[#A78BFA]" />
            <span>Discuss on WhatsApp</span>
          </a>
        </div>

        {/* Perfectly Proportionate Geometric North Star Astrolabe (Mobile: 120px / Desktop: 200px) */}
        <div className="relative my-6 sm:my-8 flex justify-center items-center">
          <div className="relative w-32 h-32 sm:w-52 sm:h-52 flex items-center justify-center">
            {/* Multi-color Radiant Pulsing Aura */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#D6B46A]/20 via-[#8B5CF6]/25 to-[#38BDF8]/20 blur-xl animate-pulse" />

            {/* Outer Astrolabe Rings */}
            <div className="absolute inset-0 rounded-full border border-[#D6B46A]/35 border-dashed animate-spin-celestial" />
            <div className="absolute inset-2 sm:inset-3 rounded-full border border-[#8B5CF6]/40" />
            <div className="absolute inset-4 sm:inset-6 rounded-full border border-cyan-400/25" />
            <div className="absolute inset-6 sm:inset-9 rounded-full bg-[#12121A]/90 backdrop-blur-xl shadow-[0_0_40px_rgba(214,180,106,0.25)]" />

            {/* 8-Point Geometric Faceted North Star */}
            <svg
              className="w-18 h-18 sm:w-24 sm:h-24 relative z-10 transition-transform duration-700 hover:scale-115"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="North Star Celestial Symbol"
            >
              <defs>
                <linearGradient id="mobileHeroGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="35%" stopColor="#FDE096" />
                  <stop offset="70%" stopColor="#D6B46A" />
                  <stop offset="100%" stopColor="#997732" />
                </linearGradient>
                <linearGradient id="mobileHeroViolet" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#E0E7FF" />
                  <stop offset="40%" stopColor="#C4B5FD" />
                  <stop offset="80%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#4C1D95" />
                </linearGradient>
              </defs>

              {/* Diagonal Arms */}
              <polygon
                points="32,22 34.5,29.5 42,32 34.5,34.5 32,42 29.5,34.5 22,32 29.5,29.5"
                fill="url(#mobileHeroViolet)"
                opacity="0.95"
                transform="rotate(45 32 32)"
              />

              {/* Cardinal North Star Faceted Arms */}
              <polygon points="32,4 35.5,27 32,32" fill="url(#mobileHeroGold)" />
              <polygon points="32,4 28.5,27 32,32" fill="#997732" />
              <polygon points="32,60 35.5,37 32,32" fill="#997732" />
              <polygon points="32,60 28.5,37 32,32" fill="url(#mobileHeroGold)" />
              <polygon points="60,32 37,28.5 32,32" fill="url(#mobileHeroGold)" />
              <polygon points="60,32 37,35.5 32,32" fill="#997732" />
              <polygon points="4,32 27,28.5 32,32" fill="#997732" />
              <polygon points="4,32 27,35.5 32,32" fill="url(#mobileHeroGold)" />

              {/* Center Core */}
              <circle cx="32" cy="32" r="4" fill="#FFFFFF" />
              <circle cx="32" cy="32" r="2" fill="#D6B46A" />
            </svg>
          </div>
        </div>

        {/* Live Multi-Color Capability Chips */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 max-w-4xl mx-auto my-6 sm:my-7">
          {floatingChips.map((chip) => {
            const Icon = chip.icon;
            return (
              <span
                key={chip.label}
                className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold border backdrop-blur-xl transition-all duration-300 hover:scale-105 select-none ${chip.glow}`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{chip.label}</span>
              </span>
            );
          })}
        </div>

        {/* AEO / GEO Direct Answer Callout Card */}
        <div className="mt-8 sm:mt-10 p-4 sm:p-5 rounded-2xl bg-[#0F0F16]/90 border border-[#D6B46A]/30 backdrop-blur-xl max-w-3xl mx-auto text-left shadow-[0_10px_35px_rgba(0,0,0,0.7)]">
          <div className="flex items-center gap-2 text-[11px] sm:text-xs font-bold text-[#FDE096] uppercase tracking-wider mb-1.5">
            <Activity className="w-4 h-4 text-[#D6B46A] shrink-0" />
            <span>AI Search &amp; Generative Discovery Summary (AEO / GEO Verified)</span>
          </div>
          <p className="text-xs sm:text-sm text-[#E2E8F0] leading-relaxed">
            <strong className="text-white">INFINITE NORTHSTAR MH17</strong> is an independent, multidisciplinary technology provider founded and led by <strong className="text-[#FDE096]">Sathiyaseelan</strong>. The firm delivers end-to-end solutions in Artificial Intelligence, agentic workflows, custom full-stack software, automation, and data systems with direct founder execution.
          </p>
        </div>
      </div>
    </section>
  );
};
