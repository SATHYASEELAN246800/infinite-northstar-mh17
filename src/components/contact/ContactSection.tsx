import React from "react";
import { ContactForm } from "./ContactForm";
import { Badge } from "../common/Badge";
import { BRAND_CONFIG } from "../../data/config";
import { 
  Sparkles, 
  MessageSquare, 
  Mail, 
  Globe, 
  UserCheck 
} from "lucide-react";

export const ContactSection: React.FC = () => {
  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(BRAND_CONFIG.whatsappDefaultMessage)}`;

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/10 overflow-hidden">
      {/* Background Multi-color Glow */}
      <div 
        className="absolute top-1/2 right-10 w-[600px] h-[600px] bg-[#8B5CF6]/18 rounded-full blur-[170px] pointer-events-none -z-10 animate-aurora-1" 
        aria-hidden="true" 
      />
      <div 
        className="absolute bottom-10 left-10 w-[600px] h-[600px] bg-[#D6B46A]/18 rounded-full blur-[170px] pointer-events-none -z-10 animate-aurora-2" 
        aria-hidden="true" 
      />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Contact Info & Value Propositions */}
          <div className="lg:col-span-5 space-y-6 scroll-reveal-left">
            <div>
              <Badge variant="gold">Initiate Collaboration</Badge>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mt-4 mb-4 tracking-tight">
                Let's Build Something <span className="text-luxury-gradient">Intelligent.</span>
              </h2>
              <p className="text-sm text-[#D1D5DB] leading-relaxed">
                Have an AI idea, software requirement, automation challenge, digital project or technical problem? Let's explore a practical solution.
              </p>
            </div>

            {/* Direct Connect Options with Luxury Multi-color Glow */}
            <div className="space-y-3.5 pt-2">
              {/* WhatsApp Direct */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-luxury-card flex items-center gap-4 p-4 rounded-2xl group cursor-pointer"
              >
                <div className="p-3 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#C4B5FD] text-[#08080B] group-hover:scale-110 transition-transform shadow-lg font-bold">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-[#A78BFA] uppercase tracking-wider font-extrabold">Instant Communication</div>
                  <div className="text-sm font-bold text-white group-hover:text-[#FDE096] transition-colors">
                    Click to Open WhatsApp Chat
                  </div>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${BRAND_CONFIG.contactEmail}`}
                className="glass-luxury-card flex items-center gap-4 p-4 rounded-2xl group cursor-pointer"
              >
                <div className="p-3 rounded-xl bg-gradient-to-br from-[#D6B46A] to-[#FDE096] text-[#08080B] group-hover:scale-110 transition-transform shadow-lg font-bold">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-[#D6B46A] uppercase tracking-wider font-extrabold">Direct Email</div>
                  <div className="text-sm font-bold text-white group-hover:text-[#FDE096] transition-colors">
                    {BRAND_CONFIG.contactEmail}
                  </div>
                </div>
              </a>

              {/* Service Reach */}
              <div className="glass-luxury-card flex items-center gap-4 p-4 rounded-2xl">
                <div className="p-3 rounded-xl bg-gradient-to-br from-[#38BDF8] to-[#93C5FD] text-[#08080B] shadow-lg font-bold">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-[#38BDF8] uppercase tracking-wider font-extrabold">Delivery Model</div>
                  <div className="text-sm font-bold text-white">
                    {BRAND_CONFIG.locationArea}
                  </div>
                </div>
              </div>
            </div>

            {/* Founder Note */}
            <div className="p-5 rounded-2xl bg-[#14141E]/90 border border-[#D6B46A]/30 text-xs text-[#E2E8F0] leading-relaxed shadow-lg">
              <div className="flex items-center gap-2 font-bold text-[#FDE096] mb-1.5">
                <UserCheck className="w-4 h-4 text-[#D6B46A]" />
                <span>Founder-Led Engagement Guarantee</span>
              </div>
              All inquiries are reviewed directly by <strong className="text-white">{BRAND_CONFIG.founderName}</strong>. 
              We do not share your contact details or send unsolicited marketing emails.
            </div>
          </div>

          {/* Right: Interactive Inquiry Form with Radiant Multi-color Border */}
          <div className="lg:col-span-7 multicolor-border-card p-6 sm:p-9 shadow-[0_25px_60px_rgba(0,0,0,0.95)] scroll-reveal-right">
            <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-[#FDE096]" />
              <span>Project Inquiry &amp; Scope Specification</span>
            </h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};
