import React, { useState, useMemo } from "react";
import { SERVICES_DATA, SERVICE_DOMAINS } from "../../data/services";
import type { ServiceItem } from "../../data/services";
import { ServiceModal } from "./ServiceModal";
import { Badge } from "../common/Badge";
import { 
  Search, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Layers
} from "lucide-react";

interface ServiceExplorerProps {
  onOpenContact: (prefilledService?: string) => void;
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
}

export const ServiceExplorer: React.FC<ServiceExplorerProps> = ({
  onOpenContact,
  selectedCategory = "All Services",
  onCategoryChange
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDomain, setActiveDomain] = useState<string>(selectedCategory);
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  React.useEffect(() => {
    if (selectedCategory && selectedCategory !== activeDomain) {
      setActiveDomain(selectedCategory);
    }
  }, [selectedCategory]);

  const handleDomainSelect = (domain: string) => {
    setActiveDomain(domain);
    if (onCategoryChange) {
      onCategoryChange(domain);
    }
  };

  const filteredServices = useMemo(() => {
    return SERVICES_DATA.filter((item) => {
      const matchesDomain = activeDomain === "All Services" || item.domain === activeDomain;
      const query = searchQuery.toLowerCase().trim();
      if (!query) return matchesDomain;

      const matchesText =
        item.name.toLowerCase().includes(query) ||
        item.shortDesc.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.technologies.some((t) => t.toLowerCase().includes(query)) ||
        item.covers.some((c) => c.toLowerCase().includes(query));

      return matchesDomain && matchesText;
    });
  }, [activeDomain, searchQuery]);

  return (
    <section id="services" className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/10 overflow-hidden">
      {/* Multi-color ambient background lighting orbs */}
      <div 
        className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-[#8B5CF6]/18 rounded-full blur-[150px] pointer-events-none -z-10 animate-aurora-1" 
        aria-hidden="true" 
      />
      <div 
        className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-[#D6B46A]/18 rounded-full blur-[150px] pointer-events-none -z-10 animate-aurora-2" 
        aria-hidden="true" 
      />
      <div 
        className="absolute top-1/2 left-1/3 w-[450px] h-[450px] bg-[#38BDF8]/12 rounded-full blur-[160px] pointer-events-none -z-10" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto">
        {/* Section Header with Scroll Reveal */}
        <div className="text-center max-w-3xl mx-auto mb-14 scroll-reveal">
          <Badge variant="gold">Comprehensive Capability Portfolio</Badge>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mt-4 mb-5 tracking-tight">
            Infinite Possibilities. <span className="text-luxury-gradient">Intelligent Execution.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
            From Artificial Intelligence and deep neural systems to high-concurrency software architectures, 
            enterprise automation, and data engines. Explore our interactive capability catalog.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="mb-12 space-y-6 scroll-reveal">
          {/* Multi-color Radiant Search Bar */}
          <div className="relative max-w-2xl mx-auto group">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#D6B46A] via-[#8B5CF6] to-[#38BDF8] opacity-35 group-hover:opacity-75 blur-md transition duration-500" />
            <div className="relative flex items-center bg-[#0F0F16] rounded-xl border border-white/15">
              <Search className="ml-4 w-5 h-5 text-[#D6B46A]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search across AI, agentic systems, software, Excel, automation, databases..."
                className="w-full pl-3 pr-4 py-4 rounded-xl bg-transparent text-white placeholder-[#94A3B8] text-sm focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="mr-4 text-xs font-bold text-[#A1A1AA] hover:text-white px-2 py-1 rounded bg-white/10"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Domain Filter Pills with Glowing Active State */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-5xl mx-auto">
            {SERVICE_DOMAINS.map((domain) => {
              const isActive = activeDomain === domain;
              return (
                <button
                  key={domain}
                  onClick={() => handleDomainSelect(domain)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 border ${
                    isActive
                      ? "bg-gradient-to-r from-[#FFF5E1] via-[#FDE096] to-[#D6B46A] text-[#08080B] border-[#FDE096] shadow-[0_0_20px_rgba(214,180,106,0.4)] scale-105"
                      : "bg-[#14141E]/80 text-[#CBD5E1] hover:text-white hover:bg-[#1E1E2C] border-white/10 hover:border-[#D6B46A]/30"
                  }`}
                >
                  {domain}
                </button>
              );
            })}
          </div>

          {/* Active Filter Metrics */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#94A3B8] max-w-5xl mx-auto px-2 text-center sm:text-left">
            <span>
              Showing <strong className="text-[#FDE096] text-sm">{filteredServices.length}</strong> technology capabilities
            </span>
            {searchQuery && (
              <span>
                Filtered by keyword: <strong className="text-[#38BDF8]">"{searchQuery}"</strong>
              </span>
            )}
          </div>
        </div>

        {/* Services Grid with Luxury Glass Cards & Live Hover Refraction */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service, index) => (
              <div
                key={service.id}
                className={`glass-luxury-card flex flex-col justify-between p-6 sm:p-7 rounded-2xl relative overflow-hidden group scroll-reveal`}
                style={{ animationDelay: `${(index % 6) * 100}ms` }}
              >
                {/* Subtle Multi-color Top Border Accent */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#D6B46A] via-[#8B5CF6] to-[#38BDF8] opacity-50 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-extrabold tracking-wider text-[#A78BFA] uppercase">
                      {service.domain}
                    </span>
                    {service.badge && (
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#D6B46A]/15 text-[#FDE096] border border-[#D6B46A]/35 shadow-[0_0_12px_rgba(214,180,106,0.15)]">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  {/* Service Title */}
                  <h3 className="text-xl font-bold text-white group-hover:text-[#FDE096] transition-colors mb-3 leading-snug">
                    {service.name}
                  </h3>

                  {/* Short Description */}
                  <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed mb-5 line-clamp-3">
                    {service.shortDesc}
                  </p>

                  {/* Sample Covers Preview */}
                  <div className="space-y-2 mb-6">
                    {service.covers.slice(0, 3).map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#E2E8F0]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D6B46A] shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10 mb-5">
                    {service.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-medium px-2.5 py-1 rounded-lg bg-[#14141E] text-[#CBD5E1] border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                    {service.technologies.length > 4 && (
                      <span className="text-[10px] px-2 py-1 rounded-lg text-[#FDE096] font-bold bg-[#D6B46A]/10 border border-[#D6B46A]/20">
                        +{service.technologies.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Card Action Buttons */}
                  <div className="flex flex-col xs:flex-row items-stretch sm:items-center gap-2 sm:gap-2.5">
                    <button
                      onClick={() => setActiveModalService(service)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 sm:py-3 px-3 rounded-xl text-xs font-bold text-white bg-[#1A1A26] hover:bg-[#242436] border border-white/15 transition-all shadow-md group-hover:border-[#D6B46A]/40"
                    >
                      <Layers className="w-3.5 h-3.5 text-[#D6B46A] shrink-0" />
                      <span className="truncate">View Full Breakdown</span>
                    </button>

                    <button
                      onClick={() => onOpenContact(service.name)}
                      className="px-4 py-2.5 sm:py-3 rounded-xl text-xs font-black text-[#08080B] bg-gradient-to-r from-[#FDE096] to-[#D6B46A] hover:brightness-110 active:scale-95 transition-all shadow-[0_0_15px_rgba(214,180,106,0.3)] text-center shrink-0"
                      title="Inquire about this capability"
                    >
                      Inquire
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty Search Fallback */
          <div className="text-center py-16 px-4 rounded-2xl bg-[#0F0F16] border border-white/15 max-w-xl mx-auto">
            <Layers className="w-10 h-10 text-[#D6B46A] mx-auto mb-3 opacity-60" />
            <h3 className="text-lg font-bold text-white mb-2">No direct service match found</h3>
            <p className="text-xs sm:text-sm text-[#A1A1AA] mb-6">
              "Technology does not fit into a fixed list of services." If your requirement isn't listed, we engineer bespoke technology solutions tailored to your unique scope.
            </p>
            <button
              onClick={() => onOpenContact("Custom Technology Requirement")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-extrabold text-[#08080B] bg-gradient-to-r from-[#FFF0D0] to-[#D6B46A]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Discuss a Custom Requirement</span>
            </button>
          </div>
        )}

        {/* Global Custom Requirement Banner with Multicolor Border */}
        <div className="multicolor-border-card mt-16 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_20px_50px_rgba(0,0,0,0.85)] scroll-reveal">
          <div className="space-y-2 text-center md:text-left">
            <Badge variant="gold">Bespoke Technology Engineering</Badge>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              Have a Unique or Unconventional Technical Challenge?
            </h3>
            <p className="text-xs sm:text-sm text-[#D1D5DB] max-w-2xl leading-relaxed">
              From bespoke AI agents and low-latency system integration to legacy reverse-engineering and advanced mathematical models, we collaborate directly with you to craft practical, intelligent digital solutions.
            </p>
          </div>

          <button
            onClick={() => onOpenContact("Custom Technology Solution")}
            className="shrink-0 flex items-center gap-2 px-7 py-4 rounded-xl text-xs font-black text-[#08080B] bg-gradient-to-r from-[#FFF5E1] via-[#FDE096] to-[#D6B46A] hover:brightness-110 active:scale-95 transition-all shadow-[0_0_25px_rgba(214,180,106,0.4)]"
          >
            <span>Discuss Custom Requirement</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Individual Service Detail Modal */}
      <ServiceModal
        service={activeModalService}
        onClose={() => setActiveModalService(null)}
        onInquire={(serviceName) => {
          setActiveModalService(null);
          onOpenContact(serviceName);
        }}
      />
    </section>
  );
};
