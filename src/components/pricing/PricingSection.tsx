import React from "react";
import { ENGAGEMENT_MODELS } from "../../data/pricing";
import { Badge } from "../common/Badge";
import { CheckCircle2, Clock, Sparkles } from "lucide-react";

interface PricingSectionProps {
  onOpenContact: (modelTitle?: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenContact }) => {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/10 overflow-hidden">
      {/* Background Multi-color Glow */}
      <div 
        className="absolute bottom-10 left-1/3 w-[550px] h-[550px] bg-[#8B5CF6]/15 rounded-full blur-[160px] pointer-events-none -z-10" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 scroll-reveal">
          <Badge variant="gold">Transparent Engagement Models</Badge>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mt-4 mb-5 tracking-tight">
            Customized Solutions. <span className="text-gold-gradient">Flexible Project Scope.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
            Every project has distinct technical specifications, integration complexity, data requirements, 
            and delivery milestones. We determine pricing transparently based on agreed scope rather than arbitrary retainers.
          </p>
        </div>

        {/* Engagement Models Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ENGAGEMENT_MODELS.map((model, index) => {
            const isFeatured = !!model.recommendedBadge;
            return (
              <div
                key={model.id}
                className={`${
                  isFeatured
                    ? "multicolor-border-card shadow-[0_20px_50px_rgba(214,180,106,0.3)] scale-[1.02]"
                    : "glass-luxury-card"
                } p-6 sm:p-7 rounded-2xl flex flex-col justify-between transition-all duration-300 relative scroll-reveal`}
                style={{ animationDelay: `${index * 120}ms` }}
              >
                {model.recommendedBadge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#FFF0D0] via-[#FDE096] to-[#D6B46A] text-[#08080B] text-[10px] font-black uppercase tracking-wider shadow-lg">
                    {model.recommendedBadge}
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-1.5 text-xs text-[#FDE096] font-bold mb-2">
                    <Clock className="w-3.5 h-3.5 text-[#D6B46A]" />
                    <span>{model.timeline}</span>
                  </div>

                  <h3 className="text-2xl font-black text-white mb-2">{model.title}</h3>

                  <p className="text-xs text-[#CBD5E1] leading-relaxed mb-6">
                    {model.bestFor}
                  </p>

                  <div className="space-y-3 mb-6">
                    {model.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E2E8F0]">
                        <CheckCircle2 className="w-4 h-4 text-[#D6B46A] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <button
                    onClick={() => onOpenContact(`Engagement Model: ${model.title}`)}
                    className={`w-full py-3.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 ${
                      isFeatured
                        ? "bg-gradient-to-r from-[#FFF5E1] via-[#FDE096] to-[#D6B46A] text-[#08080B] hover:brightness-110 shadow-xl cursor-pointer"
                        : "bg-[#1A1A26] text-white hover:bg-[#242436] border border-white/15 cursor-pointer"
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#D6B46A]" />
                    <span>Request Estimate for This Model</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
