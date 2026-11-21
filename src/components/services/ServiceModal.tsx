import React from "react";
import type { ServiceItem } from "../../data/services";
import { Badge } from "../common/Badge";
import { 
  X, 
  CheckCircle2, 
  AlertCircle, 
  Package, 
  Layers, 
  Sparkles, 
  HelpCircle 
} from "lucide-react";

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onInquire: (serviceName: string) => void;
  onSelectRelated?: (serviceId: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  service,
  onClose,
  onInquire
}) => {
  if (!service) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#08080B]/85 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
    >
      <div 
        className="relative w-full max-w-3xl my-auto bg-[#0F0F14] border border-[#D6B46A]/30 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden max-h-[92dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="relative p-5 sm:p-8 border-b border-white/10 bg-gradient-to-r from-[#14141A] via-[#1C1C23] to-[#14141A] shrink-0">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
            aria-label="Close service details"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-2 pr-8">
            <Badge variant="gold">{service.domain}</Badge>
            {service.badge && <Badge variant="violet">{service.badge}</Badge>}
          </div>

          <h2 id="service-modal-title" className="text-xl sm:text-3xl font-extrabold text-white mb-2 pr-8">
            {service.name}
          </h2>

          <p className="text-xs sm:text-base text-[#D1D5DB] leading-relaxed">
            {service.longDesc}
          </p>
        </div>

        {/* Modal Content Body */}
        <div className="p-5 sm:p-8 space-y-6 sm:space-y-8 overflow-y-auto flex-1">
          {/* What the Service Covers */}
          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase text-[#E8D5A5] flex items-center gap-2 mb-4">
              <Layers className="w-4 h-4 text-[#D6B46A]" />
              <span>What This Service Covers</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.covers.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-[#14141A]/70 border border-white/5 text-xs sm:text-sm text-[#E5E7EB]">
                  <CheckCircle2 className="w-4 h-4 text-[#D6B46A] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Problems Solved */}
          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase text-[#C4B5FD] flex items-center gap-2 mb-4">
              <AlertCircle className="w-4 h-4 text-[#8B5CF6]" />
              <span>Specific Problems It Solves</span>
            </h3>
            <div className="space-y-2">
              {service.problemsSolved.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-[#8B5CF6]/5 border border-[#8B5CF6]/15 text-xs sm:text-sm text-[#DDD6FE]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] shrink-0 mt-2" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Deliverables */}
          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase text-[#E8D5A5] flex items-center gap-2 mb-4">
              <Package className="w-4 h-4 text-[#D6B46A]" />
              <span>Concrete Deliverables</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.deliverables.map((item, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-[#1C1C23]/60 border border-[#D6B46A]/20 text-xs sm:text-sm text-white font-medium">
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Technologies Involved */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#A1A1AA] mb-3">
              Technologies & Frameworks
            </h3>
            <div className="flex flex-wrap gap-2">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-md text-xs font-medium bg-[#14141A] text-[#E8D5A5] border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Service Specific FAQ */}
          {service.faq && service.faq.length > 0 && (
            <div>
              <h3 className="text-sm font-bold tracking-wider uppercase text-[#A78BFA] flex items-center gap-2 mb-3">
                <HelpCircle className="w-4 h-4" />
                <span>Frequently Asked Question</span>
              </h3>
              <div className="space-y-3">
                {service.faq.map((f, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[#14141A] border border-white/5">
                    <p className="text-sm font-semibold text-white mb-1.5">{f.question}</p>
                    <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">{f.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer CTA */}
        <div className="p-6 border-t border-white/10 bg-[#0A0A0E] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#A1A1AA]">
            Direct engineering engagement led by <span className="text-[#E8D5A5] font-semibold">Sathiyaseelan</span>
          </div>

          <button
            onClick={() => {
              onClose();
              onInquire(service.name);
            }}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold text-[#08080B] bg-gradient-to-r from-[#FFF0D0] via-[#E8D5A5] to-[#D6B46A] hover:brightness-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(214,180,106,0.25)]"
          >
            <Sparkles className="w-4 h-4" />
            <span>Inquire About This Service</span>
          </button>
        </div>
      </div>
    </div>
  );
};
