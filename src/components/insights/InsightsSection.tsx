import React, { useState } from "react";
import { INSIGHTS_DATA } from "../../data/insights";
import type { ArticleItem } from "../../data/insights";
import { ArticleModal } from "./ArticleModal";
import { Badge } from "../common/Badge";
import { Clock, ArrowRight } from "lucide-react";

interface InsightsSectionProps {
  onOpenContact: (prefilledTopic?: string) => void;
}

export const InsightsSection: React.FC<InsightsSectionProps> = ({ onOpenContact }) => {
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);

  return (
    <section id="insights" className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/10 overflow-hidden">
      {/* Background Multi-color Glow */}
      <div 
        className="absolute top-1/3 -right-20 w-[550px] h-[550px] bg-[#8B5CF6]/15 rounded-full blur-[160px] pointer-events-none -z-10" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 scroll-reveal">
          <Badge variant="violet">Thought Leadership</Badge>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mt-4 mb-5 tracking-tight">
            Northstar <span className="text-violet-gradient">Insights</span>
          </h2>
          <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
            Technical breakdowns, engineering trade-offs, and practical lessons learned building agentic AI, 
            local offline models, resilient backend architectures, and high-performance automation pipelines.
          </p>
        </div>

        {/* Grid of Articles with Luxury Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {INSIGHTS_DATA.map((article, index) => (
            <div
              key={article.id}
              className="glass-luxury-card flex flex-col justify-between p-6 sm:p-8 rounded-2xl relative overflow-hidden group scroll-reveal"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Multi-color top border */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#8B5CF6] via-[#38BDF8] to-[#D6B46A] opacity-50 group-hover:opacity-100 transition-opacity" />

              <div>
                <div className="flex items-center justify-between text-xs text-[#A1A1AA] mb-4">
                  <span className="text-[10px] font-black text-[#A78BFA] uppercase tracking-wider">
                    {article.category}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs font-bold text-[#FDE096]">
                    <Clock className="w-3.5 h-3.5 text-[#D6B46A]" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white group-hover:text-[#FDE096] transition-colors mb-3 leading-snug">
                  {article.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed mb-6">
                  {article.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
                <span className="text-xs font-bold text-[#94A3B8]">
                  By {article.publishedDate} • Sathiyaseelan
                </span>
                <button
                  onClick={() => setSelectedArticle(article)}
                  className="flex items-center gap-1.5 text-xs font-black text-[#D6B46A] hover:text-[#FDE096] transition-colors group-hover:translate-x-1 duration-200"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Article Modal Reader */}
      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onDiscuss={(topic) => {
          setSelectedArticle(null);
          onOpenContact(topic);
        }}
      />
    </section>
  );
};
