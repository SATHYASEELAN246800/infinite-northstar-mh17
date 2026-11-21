import React from "react";
import { SOLUTIONS_DATA } from "../../data/solutions";
import { Badge } from "../common/Badge";
import { 
  AlertTriangle, 
  CheckCircle, 
  ArrowRight,
  Sparkles
} from "lucide-react";

interface SolutionsSectionProps {
  onOpenContact: (solutionTitle?: string) => void;
}

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({ onOpenContact }) => {
  return (
    <section id="solutions" className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/10 overflow-hidden">
      {/* Background Multi-color Glow */}
      <div 
        className="absolute top-1/3 -right-20 w-[550px] h-[550px] bg-[#8B5CF6]/15 rounded-full blur-[140px] pointer-events-none -z-10" 
        aria-hidden="true" 
      />
      <div 
        className="absolute bottom-10 -left-20 w-[550px] h-[550px] bg-[#38BDF8]/12 rounded-full blur-[140px] pointer-events-none -z-10" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 scroll-reveal">
          <Badge variant="violet">Real-World Outcomes</Badge>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mt-4 mb-5 tracking-tight">
            Technology That <span className="text-aurora-gradient">Solves Real Problems.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
            We don't engineer technology for technology's sake. Every system we design is targeted at 
            eliminating bottlenecks, removing repetitive labor, preventing data errors, and creating quantifiable operational leverage.
          </p>
        </div>

        {/* Solutions Grid with Luxury Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOLUTIONS_DATA.map((item, index) => (
            <div
              key={item.id}
              className="glass-luxury-card flex flex-col justify-between p-6 sm:p-7 rounded-2xl relative overflow-hidden group scroll-reveal"
              style={{ animationDelay: `${(index % 3) * 150}ms` }}
            >
              {/* Multi-color top line */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#8B5CF6] via-[#38BDF8] to-[#D6B46A] opacity-60 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Category Badge */}
                <span className="inline-block text-[11px] font-extrabold tracking-wider text-[#A78BFA] uppercase mb-3">
                  {item.category}
                </span>

                <h3 className="text-xl font-bold text-white group-hover:text-[#FDE096] transition-colors mb-4 leading-snug">
                  {item.title}
                </h3>

                {/* The Problem */}
                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 mb-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-rose-300 mb-1">
                    <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
                    <span>The Challenge</span>
                  </div>
                  <p className="text-xs text-[#E2E8F0] leading-relaxed">
                    {item.problem}
                  </p>
                </div>

                {/* The Solution */}
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 mb-5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300 mb-1">
                    <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
                    <span>Engineered Solution</span>
                  </div>
                  <p className="text-xs text-[#E2E8F0] leading-relaxed">
                    {item.solution}
                  </p>
                </div>
              </div>

              <div>
                {/* Quantifiable Impact Metrics */}
                <div className="grid grid-cols-3 gap-2 py-3 px-2 border-t border-b border-white/10 my-4 bg-white/[0.03] rounded-xl">
                  {item.impactMetrics.map((metric, i) => (
                    <div key={i} className="text-center">
                      <div className="text-xs sm:text-sm font-black text-[#FDE096]">
                        {metric.value}
                      </div>
                      <div className="text-[10px] text-[#94A3B8] line-clamp-1 mt-0.5">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {item.technologies.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-[#14141E] text-[#CBD5E1] border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Action */}
                <button
                  onClick={() => onOpenContact(`Solution: ${item.title}`)}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold text-[#C4B5FD] bg-[#8B5CF6]/15 hover:bg-[#8B5CF6]/25 border border-[#8B5CF6]/35 transition-all shadow-[0_0_15px_rgba(139,92,246,0.15)] hover:border-[#8B5CF6]/60"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#FDE096]" />
                  <span>Solve a Similar Challenge</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
