import React from "react";
import { ContactForm } from "./ContactForm";
import { Badge } from "../common/Badge";
import { BRAND_CONFIG } from "../../data/config";
import { X } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledService?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  prefilledService = ""
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#08080B]/85 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="relative w-full max-w-2xl my-auto bg-[#0F0F14] border border-[#D6B46A]/35 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.95)] overflow-hidden max-h-[92dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-white/10 bg-gradient-to-r from-[#14141A] to-[#1C1C23] relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close contact modal"
          >
            <X className="w-5 h-5" />
          </button>

          <Badge variant="gold">Direct Founder Engagement</Badge>
          <h2 className="text-xl sm:text-3xl font-extrabold text-white mt-2 pr-8">
            Let's Build Something <span className="text-gold-gradient">Intelligent.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1 pr-6">
            Submit your requirements to connect directly with {BRAND_CONFIG.founderName}.
          </p>
        </div>

        {/* Form Container */}
        <div className="p-5 sm:p-8 overflow-y-auto flex-1">
          <ContactForm initialService={prefilledService} onSuccess={onClose} />
        </div>
      </div>
    </div>
  );
};
