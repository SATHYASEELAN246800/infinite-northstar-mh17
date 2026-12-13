import React from "react";
import type { ArticleItem } from "../../data/insights";
import { Badge } from "../common/Badge";
import { X, Clock, CheckCircle2 } from "lucide-react";

interface ArticleModalProps {
  article: ArticleItem | null;
  onClose: () => void;
  onDiscuss: (title: string) => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose, onDiscuss }) => {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#08080B]/85 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="relative w-full max-w-3xl my-auto bg-[#0F0F14] border border-[#D6B46A]/30 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden max-h-[92dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-8 border-b border-white/10 bg-gradient-to-r from-[#14141A] to-[#1C1C23] relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close article modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#A1A1AA] mb-2 pr-8">
            <Badge variant="violet">{article.category}</Badge>
            <div className="flex items-center gap-2 whitespace-nowrap">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#D6B46A]" />
                {article.readTime}
              </span>
              <span>•</span>
              <span>{article.publishedDate}</span>
            </div>
          </div>

          <h2 className="text-xl sm:text-3xl font-extrabold text-white leading-tight pr-8">
            {article.title}
          </h2>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-8 space-y-6 overflow-y-auto flex-1">
          {/* Executive Summary */}
          <div className="p-4 rounded-xl bg-[#1C1C23]/60 border-l-4 border-[#D6B46A] text-xs sm:text-sm text-[#E8D5A5] leading-relaxed italic">
            "{article.summary}"
          </div>

          {/* Full Paragraphs */}
          <div className="space-y-4 text-xs sm:text-sm text-[#D1D5DB] leading-relaxed">
            {article.contentParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {/* Key Takeaways */}
          <div className="p-5 rounded-xl bg-[#14141A] border border-white/5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#A78BFA] mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#8B5CF6]" />
              <span>Architectural Takeaways</span>
            </h3>
            <ul className="space-y-2">
              {article.keyTakeaways.map((takeaway, i) => (
                <li key={i} className="text-xs sm:text-sm text-[#E5E7EB] flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D6B46A] shrink-0 mt-2" />
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/10 bg-[#0A0A0E] flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-[#71717A]">
            Authored by Sathiyaseelan • Northstar Insights
          </span>
          <button
            onClick={() => {
              onClose();
              onDiscuss(`Insight Discussion: ${article.title}`);
            }}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs font-bold text-[#08080B] bg-gradient-to-r from-[#FFF0D0] to-[#D6B46A]"
          >
            Discuss This Architecture
          </button>
        </div>
      </div>
    </div>
  );
};
