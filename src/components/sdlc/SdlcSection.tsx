import React, { useState } from "react";
import { SDLC_PHASES } from "../../data/sdlc";
import { Badge } from "../common/Badge";
import { 
  CheckCircle2, 
  FileText, 
  Sparkles, 
  ArrowRight,
  ShieldCheck
} from "lucide-react";

export const SdlcSection: React.FC = () => {
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);
  const activePhase = SDLC_PHASES[activePhaseIndex];

  return (
    <section id="sdlc" className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/10 overflow-hidden">
      {/* Background Multi-color Radial Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-[#D6B46A]/12 via-[#8B5CF6]/15 to-transparent rounded-full blur-[160px] pointer-events-none -z-10" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 scroll-reveal">
          <Badge variant="gold">Structured Engineering Methodology</Badge>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mt-4 mb-5 tracking-tight">
            How We Work: <span className="text-gold-gradient">The 7-Phase SDLC</span>
          </h2>
          <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
            Predictability, transparent communication, and rigorous technical execution at every stage. 
            From initial requirements analysis to post-deployment support, our process guarantees that software works flawlessly.
          </p>
        </div>

        {/* Phase Navigation Tabs with Multi-color Indicator */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 mb-10 max-w-6xl mx-auto scroll-reveal">
          {SDLC_PHASES.map((phase, idx) => {
            const isActive = idx === activePhaseIndex;
            const isLastOnMobile = idx === 6;
            return (
              <button
                key={phase.number}
                onClick={() => setActivePhaseIndex(idx)}
                className={`p-3.5 rounded-2xl border text-left transition-all duration-300 relative ${
                  isLastOnMobile ? "col-span-2 sm:col-span-1" : ""
                } ${
                  isActive
                    ? "bg-[#1E1E2C] border-[#D6B46A] shadow-[0_0_25px_rgba(214,180,106,0.35)] scale-105"
                    : "bg-[#0F0F16]/90 border-white/10 hover:border-white/25 text-[#94A3B8]"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className={`text-[11px] font-mono font-black ${isActive ? "text-[#FDE096]" : "text-[#71717A]"}`}>
                    {phase.number}
                  </span>
                  {isActive && <div className="w-2 h-2 rounded-full bg-[#D6B46A] animate-live-dot" />}
                </div>
                <div className={`text-xs font-black uppercase tracking-wider ${isActive ? "text-white" : "text-[#94A3B8]"}`}>
                  {phase.name}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Phase Display Card with Multicolor Radiant Border */}
        <div className="multicolor-border-card max-w-5xl mx-auto p-6 sm:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.95)] scroll-reveal">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10 mb-6">
            <div>
              <span className="text-xs font-mono font-bold text-[#FDE096] tracking-wider uppercase">
                {activePhase.phase} of 7 • {activePhase.duration}
              </span>
              <h3 className="text-2xl sm:text-4xl font-black text-white mt-1">
                {activePhase.name}
              </h3>
            </div>

            <div className="px-4 py-2 rounded-xl bg-[#D6B46A]/15 border border-[#D6B46A]/35 text-xs font-bold text-[#FDE096] shadow-[0_0_15px_rgba(214,180,106,0.2)]">
              {activePhase.keyHighlight}
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed mb-8">
            {activePhase.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Core Activities */}
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#A78BFA] mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
                <span>Primary Engineering Activities</span>
              </h4>
              <ul className="space-y-3">
                {activePhase.activities.map((act, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-[#E2E8F0]">
                    <CheckCircle2 className="w-4 h-4 text-[#D6B46A] shrink-0 mt-0.5" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tangible Deliverables */}
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#FDE096] mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#D6B46A]" />
                <span>Phase Deliverables</span>
              </h4>
              <div className="space-y-2.5">
                {activePhase.deliverables.map((del, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-[#14141E] border border-white/10 text-xs sm:text-sm text-white font-semibold flex items-center justify-between"
                  >
                    <span>{del}</span>
                    <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stepper Footer Controls */}
          <div className="mt-9 pt-6 border-t border-white/10 flex items-center justify-between">
            <button
              onClick={() => setActivePhaseIndex((prev) => Math.max(0, prev - 1))}
              disabled={activePhaseIndex === 0}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-[#A1A1AA] hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              ← Previous Phase
            </button>

            <span className="text-xs text-[#94A3B8] font-mono font-semibold">
              Phase {activePhaseIndex + 1} / {SDLC_PHASES.length}
            </span>

            <button
              onClick={() => setActivePhaseIndex((prev) => Math.min(SDLC_PHASES.length - 1, prev + 1))}
              disabled={activePhaseIndex === SDLC_PHASES.length - 1}
              className="px-5 py-2.5 rounded-xl text-xs font-black text-[#08080B] bg-gradient-to-r from-[#FDE096] to-[#D6B46A] hover:brightness-110 disabled:opacity-30 disabled:pointer-events-none transition-all flex items-center gap-1 shadow-md"
            >
              <span>Next Phase</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
