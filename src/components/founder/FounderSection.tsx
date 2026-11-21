import React from "react";
import { BRAND_CONFIG } from "../../data/config";
import { Badge } from "../common/Badge";
import { 
  Terminal, 
  Compass, 
  ShieldCheck, 
  MessageSquare,
  ArrowRight
} from "lucide-react";

interface FounderSectionProps {
  onOpenContact: () => void;
}

export const FounderSection: React.FC<FounderSectionProps> = ({ onOpenContact }) => {
  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(BRAND_CONFIG.whatsappDefaultMessage)}`;

  return (
    <section id="founder" className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/10 overflow-hidden">
      {/* Background Multi-color Radial Glow */}
      <div 
        className="absolute top-1/2 left-10 w-[550px] h-[550px] bg-[#D6B46A]/15 rounded-full blur-[150px] pointer-events-none -z-10 animate-aurora-1" 
        aria-hidden="true" 
      />
      <div 
        className="absolute top-1/3 right-10 w-[550px] h-[550px] bg-[#8B5CF6]/18 rounded-full blur-[150px] pointer-events-none -z-10 animate-aurora-2" 
        aria-hidden="true" 
      />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Spectacular Abstract Celestial Astrolabe Portrait */}
          <div className="lg:col-span-5 flex justify-center scroll-reveal-left">
            <div className="multicolor-border-card relative w-full max-w-[320px] h-[390px] sm:max-w-[350px] sm:h-[420px] p-6 shadow-[0_25px_60px_rgba(0,0,0,0.95)] flex flex-col items-center justify-center overflow-hidden group">
              {/* Internal multi-color radiant glow */}
              <div 
                className="absolute inset-0 bg-radial from-[#D6B46A]/20 via-[#8B5CF6]/12 to-transparent blur-2xl" 
                aria-hidden="true" 
              />

              {/* Celestial Compass Astrolabe Rings */}
              <div className="relative w-44 h-44 flex items-center justify-center mb-6">
                <div className="absolute inset-0 rounded-full border border-[#D6B46A]/40 border-dashed animate-spin-celestial" />
                <div className="absolute inset-2 rounded-full border border-[#8B5CF6]/45" />
                <div className="absolute inset-5 rounded-full border border-cyan-400/30" />
                <div className="absolute inset-7 rounded-full bg-[#14141E] flex items-center justify-center shadow-[inset_0_0_20px_rgba(0,0,0,0.8),0_0_30px_rgba(214,180,106,0.2)]">
                  {/* Geometric Monogram */}
                  <div className="flex flex-col items-center justify-center">
                    <span className="font-['Space_Grotesk'] text-5xl font-black text-luxury-gradient">
                      S
                    </span>
                    <span className="text-[9px] font-mono tracking-widest text-[#A78BFA] uppercase font-bold mt-0.5">
                      ARCHITECT
                    </span>
                  </div>
                </div>
              </div>

              {/* Founder Identity Information */}
              <div className="relative z-10 text-center px-4">
                <h3 className="text-2xl font-black text-white tracking-wide">
                  {BRAND_CONFIG.founderName}
                </h3>
                <p className="text-xs font-bold text-[#FDE096] tracking-widest uppercase mt-0.5">
                  {BRAND_CONFIG.founderTitle}
                </p>
                <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#CBD5E1] font-mono">
                  <Terminal className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Multidisciplinary Technology Specialist</span>
                </div>
              </div>

              {/* Coordinates Footer */}
              <div className="absolute bottom-3 inset-x-0 text-center text-[10px] font-mono text-white/30 tracking-widest uppercase">
                INFINITE NORTHSTAR • MH17
              </div>
            </div>
          </div>

          {/* Right Column: Founder Narrative */}
          <div className="lg:col-span-7 space-y-6 scroll-reveal-right">
            <div>
              <Badge variant="gold">Leadership &amp; Independent Vision</Badge>
              <h2 className="text-3xl sm:text-5xl font-black text-white mt-3 tracking-tight">
                {BRAND_CONFIG.founderHeadline}
              </h2>
              <div className="flex items-center gap-2 mt-2 text-sm font-bold text-[#FDE096]">
                <span>Led by {BRAND_CONFIG.founderName}</span>
                <span className="text-white/20">•</span>
                <span className="text-[#C4B5FD]">{BRAND_CONFIG.founderTitle}</span>
              </div>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
              {BRAND_CONFIG.founderBio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Core Tenets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="p-4 rounded-xl bg-[#0F0F16] border border-white/10 flex items-start gap-3 shadow-md">
                <Compass className="w-5 h-5 text-[#D6B46A] shrink-0 mt-0.5" />
                <div className="text-xs">
                  <strong className="text-white block font-bold mb-0.5">Expansive Technology Scope</strong>
                  <span className="text-[#94A3B8]">From neural AI & multi-agent systems to legacy systems & Excel automation.</span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#0F0F16] border border-white/10 flex items-start gap-3 shadow-md">
                <ShieldCheck className="w-5 h-5 text-[#8B5CF6] shrink-0 mt-0.5" />
                <div className="text-xs">
                  <strong className="text-white block font-bold mb-0.5">Authentic Technical Rigor</strong>
                  <span className="text-[#94A3B8]">Zero fabricated accolades or artificial customer claims. Grounded execution.</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-4">
              <button
                onClick={onOpenContact}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl text-xs font-black text-[#08080B] bg-gradient-to-r from-[#FFF5E1] via-[#FDE096] to-[#D6B46A] hover:brightness-110 active:scale-95 transition-all shadow-[0_0_30px_rgba(214,180,106,0.35)]"
              >
                <span>Discuss a Requirement with Sathiyaseelan</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl text-xs font-bold text-[#C4B5FD] bg-[#8B5CF6]/20 hover:bg-[#8B5CF6]/30 border border-[#8B5CF6]/40 active:scale-95 transition-all shadow-[0_0_20px_rgba(139,92,246,0.25)]"
              >
                <MessageSquare className="w-4 h-4 text-[#A78BFA]" />
                <span>Direct WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
