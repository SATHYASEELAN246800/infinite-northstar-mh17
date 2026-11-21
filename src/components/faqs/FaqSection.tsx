import React, { useState, useMemo } from "react";
import { FAQS_DATA } from "../../data/faqs";
import { Badge } from "../common/Badge";
import { ChevronDown, Search } from "lucide-react";

const FAQ_CATEGORIES = [
  "All Questions",
  "General & Working Model",
  "AI & Machine Learning",
  "Software & Development",
  "Automation & Productivity"
] as const;

export const FaqSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All Questions");
  const [searchQuery, setSearchQuery] = useState("");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    "faq-what-is-infinite-northstar": true,
    "faq-ai-services-offered": true
  });

  const toggleFaq = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const filteredFaqs = useMemo(() => {
    return FAQS_DATA.filter((item) => {
      const matchesCategory = activeCategory === "All Questions" || item.category === activeCategory;
      const query = searchQuery.toLowerCase().trim();
      if (!query) return matchesCategory;

      const matchesText =
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query);

      return matchesCategory && matchesText;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="faqs" className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/10 overflow-hidden">
      {/* Background Multi-color Glow */}
      <div 
        className="absolute top-1/2 left-10 w-[550px] h-[550px] bg-[#38BDF8]/15 rounded-full blur-[160px] pointer-events-none -z-10" 
        aria-hidden="true" 
      />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14 scroll-reveal">
          <Badge variant="gold">AEO &amp; Search Discovery</Badge>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mt-4 mb-5 tracking-tight">
            Frequently Answered <span className="text-gold-gradient">Questions</span>
          </h2>
          <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
            Detailed, factual answers regarding our AI capabilities, software engineering models, 
            automation techniques, and engagement processes.
          </p>
        </div>

        {/* Search & Category Pills */}
        <div className="mb-12 space-y-5 scroll-reveal">
          <div className="relative max-w-xl mx-auto group">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#D6B46A] via-[#8B5CF6] to-[#38BDF8] opacity-30 group-hover:opacity-70 blur-md transition duration-500" />
            <div className="relative flex items-center bg-[#0F0F16] rounded-xl border border-white/15">
              <Search className="ml-4 w-4 h-4 text-[#D6B46A]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search answers (e.g., RAG, agentic AI, Excel, pricing, local LLM)..."
                className="w-full pl-3 pr-4 py-3.5 rounded-xl bg-transparent text-white placeholder-[#94A3B8] text-xs sm:text-sm focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {FAQ_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                    isActive
                      ? "bg-gradient-to-r from-[#FDE096] to-[#D6B46A] text-[#08080B] font-extrabold border-[#FDE096] shadow-[0_0_15px_rgba(214,180,106,0.3)] scale-105"
                      : "bg-[#14141E]/80 text-[#CBD5E1] hover:text-white border-white/10"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3.5">
          {filteredFaqs.map((faq) => {
            const isOpen = !!openIds[faq.id];
            return (
              <div
                key={faq.id}
                className="glass-luxury-card rounded-2xl overflow-hidden transition-all duration-300 scroll-reveal"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between p-5 text-left text-sm sm:text-base font-bold text-white hover:text-[#FDE096] transition-colors focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#D6B46A] shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 text-xs sm:text-sm text-[#D1D5DB] leading-relaxed border-t border-white/10 pt-4 animate-in fade-in duration-200">
                    <p>{faq.answer}</p>
                    <div className="mt-3 text-[10px] font-mono font-bold text-[#A78BFA] uppercase tracking-wider">
                      Domain: {faq.category}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
