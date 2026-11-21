import React, { useState } from "react";
import { BRAND_CONFIG } from "../../data/config";
import { X, ShieldCheck } from "lucide-react";

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: "privacy" | "terms" | "scope";
}

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen,
  onClose,
  defaultTab = "privacy"
}) => {
  const [activeTab, setActiveTab] = useState<"privacy" | "terms" | "scope">(defaultTab);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#08080B]/85 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="relative w-full max-w-3xl my-auto bg-[#0F0F14] border border-white/10 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden max-h-[92dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-white/10 bg-[#14141A] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#D6B46A] shrink-0" />
            <h2 className="text-base sm:text-lg font-bold text-white">
              Legal, Privacy &amp; Engagement Policies
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-white/5 bg-[#0A0A0E] px-4 sm:px-6 shrink-0 overflow-x-auto">
          <button
            onClick={() => setActiveTab("privacy")}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition-colors ${
              activeTab === "privacy"
                ? "border-[#D6B46A] text-[#E8D5A5]"
                : "border-transparent text-[#A1A1AA] hover:text-white"
            }`}
          >
            Privacy Policy
          </button>
          <button
            onClick={() => setActiveTab("terms")}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition-colors ${
              activeTab === "terms"
                ? "border-[#D6B46A] text-[#E8D5A5]"
                : "border-transparent text-[#A1A1AA] hover:text-white"
            }`}
          >
            Terms of Service
          </button>
          <button
            onClick={() => setActiveTab("scope")}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition-colors ${
              activeTab === "scope"
                ? "border-[#D6B46A] text-[#E8D5A5]"
                : "border-transparent text-[#A1A1AA] hover:text-white"
            }`}
          >
            Project Scope Terms
          </button>
        </div>

        {/* Body Content */}
        <div className="p-5 sm:p-8 space-y-4 overflow-y-auto flex-1 text-xs sm:text-sm text-[#D1D5DB] leading-relaxed">
          {activeTab === "privacy" && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white">Data Privacy &amp; Handling Principles</h3>
              <p>
                {BRAND_CONFIG.companyName} ("we", "us", or "our"), founded and operated by {BRAND_CONFIG.founderName}, 
                is committed to protecting the privacy of prospective clients and visitors to our digital presence.
              </p>
              <h4 className="font-semibold text-white">1. Information We Collect</h4>
              <p>
                We only collect information voluntarily provided by you through our project inquiry forms or direct messaging (such as your name, email address, phone number, company name, and project descriptions). We do not sell, rent, or trade personal data to third parties.
              </p>
              <h4 className="font-semibold text-white">2. Confidentiality of Client Intellectual Property</h4>
              <p>
                All project requirements, proprietary business workflows, sample code, and documents shared during consultation are treated with strict confidentiality. Non-Disclosure Agreements (NDAs) can be executed upon request prior to technical disclosure.
              </p>
              <h4 className="font-semibold text-white">3. Third-Party Analytics &amp; Cookies</h4>
              <p>
                This website may utilize minimal, privacy-conscious performance analytics to monitor site reliability without tracking cross-site user behavior.
              </p>
            </div>
          )}

          {activeTab === "terms" && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white">Terms of Website Use</h3>
              <p>
                By accessing this website, you agree to these terms. All trademarks, logos, content, and original software demonstrations featured on this website are the property of {BRAND_CONFIG.companyName} and {BRAND_CONFIG.founderName}.
              </p>
              <h4 className="font-semibold text-white">1. Honest &amp; Transparent Representation</h4>
              <p>
                {BRAND_CONFIG.companyName} operates as an independent, founder-led technology solutions provider. We do not claim fabricated corporate affiliations, unverified enterprise partnerships, or artificial customer statistics.
              </p>
              <h4 className="font-semibold text-white">2. Scope of Technical Services</h4>
              <p>
                Services presented in our capability catalog represent genuine technical competencies subject to project feasibility, agreed technical scope, resource availability, and commercial agreement.
              </p>
            </div>
          )}

          {activeTab === "scope" && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white">Project Scope &amp; Delivery Standards</h3>
              <p>
                Every engineering engagement undertaken by {BRAND_CONFIG.companyName} is governed by a mutually agreed scope agreement or statement of work.
              </p>
              <h4 className="font-semibold text-white">1. Source Code &amp; Intellectual Property Ownership</h4>
              <p>
                Upon completion of agreed milestones and full settlement of invoices, 100% of custom-developed software deliverables, application source code, and project documentation become the exclusive intellectual property of the client.
              </p>
              <h4 className="font-semibold text-white">2. Security &amp; Legal Boundaries</h4>
              <p>
                We perform software development, automation, and security audits strictly within authorized and lawful boundaries. We do not engage in unauthorized penetration testing, bypass of third-party platform terms of service, or illegal system access.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#0A0A0E] border-t border-white/5 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-[#1C1C23] hover:bg-[#252530]"
          >
            Close Policy
          </button>
        </div>
      </div>
    </div>
  );
};
