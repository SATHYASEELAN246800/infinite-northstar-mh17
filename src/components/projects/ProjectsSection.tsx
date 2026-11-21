import React, { useState, useMemo } from "react";
import { PROJECTS_DATA } from "../../data/projects";
import type { ProjectItem } from "../../data/projects";
import { ProjectModal } from "./ProjectModal";
import { Badge } from "../common/Badge";

interface ProjectsSectionProps {
  onOpenContact: (prefilledService?: string) => void;
}

const CATEGORIES = ["All Projects", "AI & Agents", "Software & SaaS", "Automation & Data", "Productivity & Tools"] as const;

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenContact }) => {
  const [activeCategory, setActiveCategory] = useState<string>("All Projects");
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All Projects") return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/10 overflow-hidden">
      {/* Background Multi-color Glow */}
      <div 
        className="absolute top-1/3 -left-20 w-[550px] h-[550px] bg-[#D6B46A]/15 rounded-full blur-[150px] pointer-events-none -z-10" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 scroll-reveal">
          <Badge variant="gold">Engineering Lab &amp; Prototypes</Badge>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mt-4 mb-5 tracking-tight">
            Technology in Motion. <span className="text-gold-gradient">Ideas in Development.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
            We build practical prototypes, lab experiments, and production solutions across multi-agent AI, 
            local models, resilient APIs, and Office data engines. Each project is honestly labeled with its current operational status.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 max-w-3xl mx-auto scroll-reveal">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                  isActive
                    ? "bg-gradient-to-r from-[#FDE096] to-[#D6B46A] text-[#08080B] font-extrabold border-[#FDE096] shadow-[0_0_20px_rgba(214,180,106,0.4)] scale-105"
                    : "bg-[#14141E]/80 text-[#CBD5E1] hover:text-white border-white/10"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grid of Projects with Luxury Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="glass-luxury-card flex flex-col justify-between p-6 sm:p-7 rounded-2xl relative overflow-hidden group scroll-reveal"
              style={{ animationDelay: `${(index % 3) * 150}ms` }}
            >
              {/* Multi-color top border */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#D6B46A] via-[#8B5CF6] to-[#38BDF8] opacity-50 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Header Labels */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-black tracking-wider text-[#A78BFA] uppercase">
                    {project.category}
                  </span>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#8B5CF6]/15 text-[#C4B5FD] border border-[#8B5CF6]/35 shadow-[0_0_10px_rgba(139,92,246,0.2)]">
                    {project.statusLabel}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-[#FDE096] transition-colors mb-3 leading-snug">
                  {project.name}
                </h3>

                <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed mb-5 line-clamp-3">
                  {project.shortSummary}
                </p>

                {/* Metrics Preview */}
                <div className="grid grid-cols-3 gap-2 py-3 px-3 rounded-xl bg-[#14141E] border border-white/10 mb-5">
                  {project.metrics.map((m, idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-xs font-black text-[#FDE096] truncate">{m.value}</div>
                      <div className="text-[9px] text-[#94A3B8] truncate mt-0.5">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-[#14141E] text-[#CBD5E1] border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="text-[10px] text-[#FDE096] font-bold self-center">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex flex-col xs:flex-row items-stretch sm:items-center gap-2">
                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="flex-1 py-2.5 sm:py-3 px-3 rounded-xl text-xs font-bold text-white bg-[#1A1A26] hover:bg-[#242436] border border-white/15 transition-all shadow-md group-hover:border-[#D6B46A]/40 text-center truncate"
                  >
                    Explore Architecture
                  </button>
                  <button
                    onClick={() => onOpenContact(`Project: ${project.name}`)}
                    className="px-4 py-2.5 sm:py-3 rounded-xl text-xs font-black text-[#08080B] bg-gradient-to-r from-[#FDE096] to-[#D6B46A] hover:brightness-110 active:scale-95 transition-all shadow-[0_0_15px_rgba(214,180,106,0.3)] text-center shrink-0"
                  >
                    Inquire
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
        onInquire={(proj) => {
          setActiveModalProject(null);
          onOpenContact(proj);
        }}
      />
    </section>
  );
};
