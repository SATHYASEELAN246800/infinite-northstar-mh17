import React, { useState, useEffect } from "react";
import { NorthstarLogo } from "../common/NorthstarLogo";
import { BRAND_CONFIG } from "../../data/config";
import { 
  Menu, 
  X, 
  ChevronDown, 
  MessageSquare, 
  Sparkles, 
  Code2, 
  Server, 
  Cpu, 
  Database, 
  FileSpreadsheet, 
  ShieldCheck, 
  Compass
} from "lucide-react";

interface NavbarProps {
  onOpenContact: (prefilledService?: string) => void;
  onSelectCategory?: (category: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onOpenContact, 
  onSelectCategory
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#founder" },
    { label: "Services", href: "#services", hasDropdown: true },
    { label: "Solutions", href: "#solutions" },
    { label: "SDLC", href: "#sdlc" },
    { label: "Stack", href: "#tech-stack" },
    { label: "Projects", href: "#projects" },
    { label: "Insights", href: "#insights" },
    { label: "Contact", href: "#contact" }
  ];

  const serviceCategories = [
    { title: "AI & Intelligence", domain: "Artificial Intelligence", icon: Sparkles, desc: "Agentic AI, RAG, Local LLMs, Vision, NLP", color: "from-[#8B5CF6] to-[#38BDF8]" },
    { title: "Software Engineering", domain: "Software Engineering", icon: Code2, desc: "Full-Stack, SaaS, APIs, Microservices", color: "from-[#D6B46A] to-[#FDE096]" },
    { title: "IT & Infrastructure", domain: "IT & Infrastructure", icon: Server, desc: "OS configuration, Networking, Systems troubleshooting", color: "from-[#38BDF8] to-[#818CF8]" },
    { title: "Intelligent Automation", domain: "Automation", icon: Cpu, desc: "Python, n8n, RPA, cross-app workflows", color: "from-[#10B981] to-[#34D399]" },
    { title: "Data & Databases", domain: "Data & Database", icon: Database, desc: "PostgreSQL, Redis, ETL pipelines, analytics", color: "from-[#F59E0B] to-[#FDE096]" },
    { title: "Microsoft & Productivity", domain: "Microsoft & Productivity", icon: FileSpreadsheet, desc: "Excel VBA, Power BI, Power Automate, M365", color: "from-[#EC4899] to-[#F43F5E]" },
    { title: "Cybersecurity & QA", domain: "Cybersecurity", icon: ShieldCheck, desc: "Authorized AppSec reviews, automated testing", color: "from-[#F43F5E] to-[#A855F7]" },
    { title: "Emerging & Custom Tech", domain: "Emerging & Custom Tech", icon: Compass, desc: "Edge AI, PoCs, bespoke digital solutions", color: "from-[#8B5CF6] to-[#D6B46A]" }
  ];

  const handleCategoryClick = (domain: string) => {
    setServicesDropdownOpen(false);
    setMobileMenuOpen(false);
    if (onSelectCategory) {
      onSelectCategory(domain);
    }
    const elem = document.getElementById("services");
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(BRAND_CONFIG.whatsappDefaultMessage)}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#08080B]/92 backdrop-blur-2xl border-b border-white/10 shadow-[0_10px_35px_rgba(0,0,0,0.8)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      {/* Top Live Multi-Color Scroll Progress Bar */}
      <div 
        id="scroll-progress-bar"
        className="absolute top-0 left-0 h-[3px] scroll-progress-bar transition-[width] duration-75 ease-out z-50 pointer-events-none transform-gpu"
        style={{ width: "0%" }}
        aria-hidden="true"
      />

      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2">
          {/* Brand Logo with High-Contrast Prominence */}
          <a href="#hero" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] rounded-lg shrink-0">
            <NorthstarLogo size="md" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-0.5 xl:gap-1" aria-label="Main Navigation">
            {navLinks.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <a
                      href={link.href}
                      className="flex items-center gap-1 px-1.5 xl:px-2 py-1.5 text-[12.5px] xl:text-[13px] font-semibold text-[#E5E7EB] hover:text-[#FDE096] transition-colors rounded-lg hover:bg-white/[0.04] whitespace-nowrap"
                      onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                    >
                      <span>{link.label}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-[#D6B46A] transition-transform duration-200" />
                    </a>

                    {/* Services Mega Dropdown with Luxury Multi-color Glow */}
                    {servicesDropdownOpen && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[620px] p-5 rounded-2xl bg-[#0F0F16]/95 backdrop-blur-3xl border border-[#D6B46A]/30 shadow-[0_25px_60px_rgba(0,0,0,0.95),0_0_35px_rgba(139,92,246,0.15)] grid grid-cols-2 gap-3 transition-all animate-in fade-in slide-in-from-top-2 duration-200">
                        {serviceCategories.map((cat) => {
                          const IconComp = cat.icon;
                          return (
                            <button
                              key={cat.title}
                              onClick={() => handleCategoryClick(cat.domain)}
                              className="flex items-start gap-3 p-3 rounded-xl text-left hover:bg-white/[0.06] transition-all border border-transparent hover:border-[#D6B46A]/30 group relative overflow-hidden"
                            >
                              <div className={`p-2.5 rounded-lg bg-gradient-to-br ${cat.color} text-[#08080B] font-bold shadow-md group-hover:scale-105 transition-transform`}>
                                <IconComp className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="text-xs font-bold text-white group-hover:text-[#FDE096] transition-colors">
                                  {cat.title}
                                </div>
                                <div className="text-[11px] text-[#A1A1AA] line-clamp-1 mt-0.5">
                                  {cat.desc}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                        <div className="col-span-2 pt-3 border-t border-white/10 flex justify-between items-center text-xs">
                          <span className="text-[#C4B5FD] flex items-center gap-1.5 font-medium">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-live-dot" />
                            64+ Capabilities Ready for Custom Delivery
                          </span>
                          <a
                            href="#services"
                            onClick={() => setServicesDropdownOpen(false)}
                            className="text-[#D6B46A] hover:text-[#FDE096] hover:underline flex items-center gap-1 font-bold"
                          >
                            Explore Full Catalog →
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-1.5 xl:px-2 py-1.5 text-[12.5px] xl:text-[13px] font-semibold text-[#E5E7EB] hover:text-[#FDE096] transition-colors rounded-lg hover:bg-white/[0.04] whitespace-nowrap"
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Action CTAs & Live Status Indicator (Desktop) */}
          <div className="hidden xl:flex items-center gap-2 shrink-0">
            {/* Live Status Pill */}
            <div className="hidden 2xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-semibold text-emerald-300 whitespace-nowrap shrink-0">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-live-dot shrink-0" />
              <span>Agile Engagements Active</span>
            </div>

            {/* WhatsApp Direct Action */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-xl text-xs font-bold text-[#C4B5FD] hover:text-white bg-[#8B5CF6]/15 hover:bg-[#8B5CF6]/25 border border-[#8B5CF6]/40 transition-all shadow-[0_0_15px_rgba(139,92,246,0.2)] whitespace-nowrap shrink-0"
              title="Discuss directly on WhatsApp"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#A78BFA] shrink-0" />
              <span>WhatsApp</span>
            </a>

            {/* Primary Start a Project Button with Multi-color Radiant Glow */}
            <button
              onClick={() => onOpenContact()}
              className="relative group overflow-hidden px-3 xl:px-3.5 py-1.5 rounded-xl text-xs font-extrabold text-[#08080B] bg-gradient-to-r from-[#FFF5E1] via-[#FDE096] via-[#D6B46A] to-[#E8D5A5] hover:brightness-110 active:scale-95 transition-all shadow-[0_0_25px_rgba(214,180,106,0.4)] whitespace-nowrap shrink-0"
            >
              <span className="flex items-center gap-1.5 relative z-10">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>Start a Project</span>
              </span>
            </button>
          </div>

          {/* Tablet & Mobile Header Right Controls */}
          <div className="flex xl:hidden items-center gap-1.5 sm:gap-2 shrink-0">
            {/* WhatsApp Icon Pill on Mobile / Tablet */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 sm:px-3 sm:py-1.5 rounded-lg text-xs font-bold text-[#C4B5FD] bg-[#8B5CF6]/15 border border-[#8B5CF6]/35 flex items-center gap-1.5 shrink-0"
              aria-label="WhatsApp"
            >
              <MessageSquare className="w-4 h-4 text-[#A78BFA]" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            <button
              onClick={() => onOpenContact()}
              className="px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-black text-[#08080B] bg-gradient-to-r from-[#FDE096] to-[#D6B46A] shadow-md whitespace-nowrap shrink-0"
            >
              Inquire
            </button>

            {/* Navigation Hamburger Toggle (Visible on all screens < 1280px) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 sm:p-2 rounded-lg text-white hover:text-[#D6B46A] hover:bg-white/10 transition-colors focus:outline-none shrink-0"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6 text-[#FDE096]" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer (Anchored directly under Navbar at all scroll heights) */}
      {mobileMenuOpen && (
        <div className="xl:hidden absolute inset-x-0 top-full bg-[#08080B]/98 backdrop-blur-3xl border-b border-[#D6B46A]/25 px-5 py-6 shadow-[0_25px_60px_rgba(0,0,0,0.95)] animate-in slide-in-from-top-2 duration-200 max-h-[85vh] overflow-y-auto">
          <nav className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-3 rounded-xl text-sm font-semibold text-[#F5F5F7] hover:bg-white/5 hover:text-[#D6B46A] transition-colors flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-xs text-white/30">→</span>
              </a>
            ))}

            <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-sm font-bold text-[#C4B5FD] bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 shadow-lg active:scale-98 transition-transform"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Discuss on WhatsApp</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-sm font-extrabold text-[#08080B] bg-gradient-to-r from-[#FFF0D0] to-[#D6B46A] shadow-xl active:scale-98 transition-transform"
              >
                <Sparkles className="w-4 h-4" />
                <span>Start a Project</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
