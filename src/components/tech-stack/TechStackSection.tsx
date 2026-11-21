import React, { useState, useMemo } from "react";
import { TECHNOLOGIES_DATA, TECH_CATEGORIES } from "../../data/technologies";
import type { TechCategory } from "../../data/technologies";
import { Badge } from "../common/Badge";

export const TechStackSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<TechCategory>("All Stacks");

  const filteredTech = useMemo(() => {
    if (activeCategory === "All Stacks") return TECHNOLOGIES_DATA;
    return TECHNOLOGIES_DATA.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="tech-stack" className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/10 overflow-hidden">
      {/* Background Multi-color Glow */}
      <div 
        className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#38BDF8]/15 rounded-full blur-[150px] pointer-events-none -z-10" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 scroll-reveal">
          <Badge variant="violet">Modern Engineering Foundation</Badge>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mt-4 mb-5 tracking-tight">
            Technology Stack &amp; <span className="text-aurora-gradient">Tooling Matrix</span>
          </h2>
          <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
            We operate across modern languages, scalable frameworks, resilient database engines, 
            and cutting-edge AI orchestration stacks. Filter by discipline to explore our technical competencies.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 max-w-4xl mx-auto scroll-reveal">
          {TECH_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                  isActive
                    ? "bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#38BDF8] text-white border-[#C4B5FD] shadow-[0_0_20px_rgba(139,92,246,0.4)] scale-105"
                    : "bg-[#14141E]/80 text-[#CBD5E1] hover:text-white hover:bg-[#1E1E2C] border-white/10"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grid of Tech Items with Luxury Glass Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredTech.map((item, index) => (
            <div
              key={item.name}
              className="glass-luxury-card p-5 rounded-2xl flex flex-col justify-between scroll-reveal relative overflow-hidden group"
              style={{ animationDelay: `${(index % 8) * 60}ms` }}
            >
              {/* Card top border shimmer */}
              <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-[#D6B46A] via-[#8B5CF6] to-[#38BDF8] opacity-40 group-hover:opacity-100 transition-opacity" />

              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-extrabold tracking-wider text-[#A78BFA] uppercase">
                    {item.category}
                  </span>
                  <span
                    className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${
                      item.proficiency === "Production"
                        ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/35 shadow-[0_0_10px_rgba(16,185,129,0.2)]"
                        : item.proficiency === "Advanced"
                        ? "bg-[#D6B46A]/15 text-[#FDE096] border-[#D6B46A]/35 shadow-[0_0_10px_rgba(214,180,106,0.2)]"
                        : "bg-cyan-500/15 text-cyan-300 border-cyan-500/35 shadow-[0_0_10px_rgba(56,189,248,0.2)]"
                    }`}
                  >
                    {item.proficiency}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-[#FDE096] transition-colors mb-2">
                  {item.name}
                </h3>

                <p className="text-xs text-[#CBD5E1] leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-white/10 text-[11px] text-[#94A3B8]">
                <span className="font-bold text-[#FDE096]">Applied in: </span>
                <span>{item.popularFor}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
