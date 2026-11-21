import React from "react";
import { NorthstarLogo } from "../common/NorthstarLogo";
import { BRAND_CONFIG } from "../../data/config";
import { 
  ArrowUp, 
  MessageSquare, 
  Mail, 
  Sparkles, 
  Terminal 
} from "lucide-react";

interface FooterProps {
  onOpenContact: (prefill?: string) => void;
  onOpenLegal: (tab?: "privacy" | "terms" | "scope") => void;
  onSelectCategory?: (category: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenContact,
  onOpenLegal,
  onSelectCategory
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(BRAND_CONFIG.whatsappDefaultMessage)}`;

  const quickLinks = [
    { label: "Home", href: "#hero" },
    { label: "Capabilities Catalog", href: "#services" },
    { label: "Real-World Solutions", href: "#solutions" },
    { label: "7-Phase SDLC", href: "#sdlc" },
    { label: "Technology Stack", href: "#tech-stack" },
    { label: "Prototypes & Projects", href: "#projects" },
    { label: "Northstar Insights", href: "#insights" },
    { label: "Founder Profile", href: "#founder" },
    { label: "FAQs", href: "#faqs" },
    { label: "Contact & Estimate", href: "#contact" }
  ];

  const domainColumns = [
    { name: "Artificial Intelligence", domain: "Artificial Intelligence" },
    { name: "Software Engineering", domain: "Software Engineering" },
    { name: "IT & Infrastructure", domain: "IT & Infrastructure" },
    { name: "Intelligent Automation", domain: "Automation" },
    { name: "Data & Databases", domain: "Data & Database" },
    { name: "Microsoft & Productivity", domain: "Microsoft & Productivity" },
    { name: "Cybersecurity & QA", domain: "Cybersecurity" },
    { name: "Emerging & Custom Tech", domain: "Emerging & Custom Tech" }
  ];

  const handleDomainClick = (domain: string) => {
    if (onSelectCategory) {
      onSelectCategory(domain);
    }
    const elem = document.getElementById("services");
    if (elem) elem.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#050506] border-t border-white/10 pt-16 pb-12 px-4 sm:px-6 lg:px-8 text-xs text-[#A1A1AA] overflow-hidden">
      {/* Background ambient glow */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-48 bg-gradient-to-t from-[#D6B46A]/5 via-transparent to-transparent blur-3xl pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/5">
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <a href="#hero" className="inline-block">
              <NorthstarLogo size="lg" />
            </a>
            <p className="text-sm text-[#D1D5DB] max-w-sm leading-relaxed">
              {BRAND_CONFIG.brandStatement}
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#E8D5A5]">
              <Terminal className="w-3.5 h-3.5 text-[#D6B46A]" />
              <span>Founder &amp; CEO: {BRAND_CONFIG.founderName}</span>
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#8B5CF6]/15 hover:bg-[#8B5CF6]/25 border border-[#8B5CF6]/30 text-[#C4B5FD] transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#A78BFA]" />
                <span>WhatsApp Chat</span>
              </a>

              <a
                href={`mailto:${BRAND_CONFIG.contactEmail}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14141A] hover:bg-[#1C1C23] border border-white/10 text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#D6B46A]" />
                <span>{BRAND_CONFIG.contactEmail}</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-[#D6B46A] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Capability Domains
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {domainColumns.map((d) => (
                <button
                  key={d.name}
                  onClick={() => handleDomainClick(d.domain)}
                  className="text-left hover:text-[#E8D5A5] transition-colors truncate"
                >
                  • {d.name}
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-white/5">
              <button
                onClick={() => onOpenContact()}
                className="w-full py-2.5 rounded-xl text-xs font-bold text-[#08080B] bg-gradient-to-r from-[#FFF0D0] to-[#D6B46A] flex items-center justify-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Start a Project</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#71717A] text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} {BRAND_CONFIG.companyName}. All Rights Reserved. Directed by {BRAND_CONFIG.founderName}.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={() => onOpenLegal("privacy")}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              onClick={() => onOpenLegal("terms")}
              className="hover:text-white transition-colors"
            >
              Terms of Service
            </button>
            <span>•</span>
            <button
              onClick={() => onOpenLegal("scope")}
              className="hover:text-white transition-colors"
            >
              Project Scope
            </button>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2 rounded-lg bg-[#14141A] hover:bg-[#1C1C23] text-white border border-white/10 transition-colors flex items-center gap-1"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#D6B46A]" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
