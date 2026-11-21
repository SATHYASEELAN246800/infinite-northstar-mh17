import React from "react";
import { Badge } from "../common/Badge";
import { 
  Sparkles, 
  UserCheck, 
  Zap, 
  RefreshCw, 
  ShieldCheck, 
  Layers 
} from "lucide-react";

export const WhyUsSection: React.FC = () => {
  const differentiators = [
    {
      title: "Multidisciplinary Scope",
      icon: Layers,
      color: "from-[#D6B46A] to-[#FDE096] text-[#08080B]",
      desc: "Technology rarely fits in a single box. We bridge modern AI, full-stack software, data engineering, Excel macros, and cloud infrastructure under one unified technical vision."
    },
    {
      title: "Direct Founder-Led Execution",
      icon: UserCheck,
      color: "from-[#8B5CF6] to-[#C4B5FD] text-[#08080B]",
      desc: "Work directly with Sathiyaseelan. No junior account managers, no layers of bureaucratic communication, and no game of telephone between requirements and code."
    },
    {
      title: "Automation-First Thinking",
      icon: Zap,
      color: "from-[#38BDF8] to-[#93C5FD] text-[#08080B]",
      desc: "Why spend human hours on manual busywork? We systematically identify repetitive bottlenecks and engineer elegant, self-healing automation pipelines."
    },
    {
      title: "Practical, Grounded AI",
      icon: Sparkles,
      color: "from-[#A855F7] to-[#DDD6FE] text-[#08080B]",
      desc: "We prioritize tangible business leverage over generative AI hype: verified RAG systems with source citations, local offline LLMs with zero token fees, and agentic workflows."
    },
    {
      title: "Clean, Maintainable Code",
      icon: ShieldCheck,
      color: "from-[#10B981] to-[#6EE7B7] text-[#08080B]",
      desc: "Full source code ownership, type safety, modular component hierarchies, and automated test coverage so your software can scale effortlessly without accumulating debt."
    },
    {
      title: "Agile & Transparent Collaboration",
      icon: RefreshCw,
      color: "from-[#F43F5E] to-[#FDA4AF] text-[#08080B]",
      desc: "Frequent milestone check-ins, rapid feedback loops, and clear deliverables. You always know exactly what is built, how it works, and how to operate it."
    }
  ];

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/10 overflow-hidden">
      {/* Background Multi-color Glow */}
      <div 
        className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-[#8B5CF6]/15 rounded-full blur-[150px] pointer-events-none -z-10" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 scroll-reveal">
          <Badge variant="gold">Why INFINITE NORTHSTAR MH17</Badge>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mt-4 mb-5 tracking-tight">
            Multidisciplinary Technology. <span className="text-luxury-gradient">One Independent Vision.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
            Technology challenges rarely fit into a single category. Our approach brings together AI, 
            software engineering, automation, data, infrastructure and digital productivity to explore 
            customized solutions for diverse requirements.
          </p>
        </div>

        {/* Differentiators Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentiators.map((diff, i) => {
            const Icon = diff.icon;
            return (
              <div
                key={i}
                className="glass-luxury-card p-7 rounded-2xl relative overflow-hidden group scroll-reveal"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Multi-color accent top line */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#D6B46A] via-[#8B5CF6] to-[#38BDF8] opacity-50 group-hover:opacity-100 transition-opacity" />

                <div className={`p-3.5 rounded-2xl bg-gradient-to-br ${diff.color} w-fit mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black text-white mb-2.5 group-hover:text-[#FDE096] transition-colors">
                  {diff.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                  {diff.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
