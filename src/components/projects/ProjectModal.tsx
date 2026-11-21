import React from "react";
import type { ProjectItem } from "../../data/projects";
import { Badge } from "../common/Badge";
import { 
  X, 
  CheckCircle2, 
  Sparkles, 
  Activity 
} from "lucide-react";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: (projectName: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onInquire }) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#08080B]/85 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="relative w-full max-w-2xl my-auto bg-[#0F0F14] border border-[#D6B46A]/30 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden max-h-[92dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-8 border-b border-white/10 bg-gradient-to-r from-[#14141A] to-[#1C1C23] relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-2 pr-8">
            <Badge variant="gold">{project.category}</Badge>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#8B5CF6]/15 text-[#C4B5FD] border border-[#8B5CF6]/30">
              {project.statusLabel}
            </span>
          </div>

          <h2 className="text-xl sm:text-3xl font-extrabold text-white mb-2 pr-8">
            {project.name}
          </h2>
          <p className="text-xs sm:text-sm text-[#D1D5DB] leading-relaxed">
            {project.shortSummary}
          </p>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-8 space-y-6 overflow-y-auto flex-1">
          {/* Full architectural description */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#A78BFA] mb-2">
              Architecture &amp; Implementation Overview
            </h3>
            <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
              {project.fullDescription}
            </p>
          </div>

          {/* Key highlights */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#E8D5A5] mb-3">
              Key Engineering Highlights
            </h3>
            <div className="space-y-2">
              {project.highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-[#14141A] border border-white/5 text-xs sm:text-sm text-[#E5E7EB]">
                  <CheckCircle2 className="w-4 h-4 text-[#D6B46A] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Performance metrics */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#C4B5FD] mb-3 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" />
              <span>Observed Metrics &amp; Characteristics</span>
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {project.metrics.map((m, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-[#1C1C23] border border-white/5 text-center">
                  <div className="text-xs sm:text-sm font-extrabold text-[#E8D5A5]">
                    {m.value}
                  </div>
                  <div className="text-[10px] text-[#A1A1AA] line-clamp-1">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#A1A1AA] mb-2">
              Technologies &amp; Libraries
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded bg-[#14141A] text-xs font-medium text-[#E8D5A5] border border-white/5"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/10 bg-[#0A0A0E] flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-[#71717A]">
            Genuine prototype / lab architecture developed independently.
          </span>
          <button
            onClick={() => {
              onClose();
              onInquire(`Project: ${project.name}`);
            }}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs font-bold text-[#08080B] bg-gradient-to-r from-[#FFF0D0] to-[#D6B46A]"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Discuss This Project</span>
          </button>
        </div>
      </div>
    </div>
  );
};
