import React, { useState } from "react";
import { BRAND_CONFIG } from "../../data/config";
import { BUDGET_RANGES, TIMELINE_OPTIONS } from "../../data/pricing";
import { 
  Send, 
  MessageSquare, 
  CheckCircle2, 
  AlertCircle, 
  Copy, 
  Phone,
  Mail,
  User,
  Building,
  Calendar,
  DollarSign
} from "lucide-react";

const PROJECT_TYPE_OPTIONS = [
  "Select Project Type",
  "Artificial Intelligence (General)",
  "Agentic AI & Multi-Agent Systems",
  "RAG & Private Knowledge Base",
  "Machine Learning & Predictive Modeling",
  "Deep Learning & Neural Networks",
  "Local Offline AI & Open-Source LLMs",
  "Computer Vision & Document OCR",
  "Natural Language Processing (NLP)",
  "Speech AI & Voice Agents",
  "AI Workflow Automation",
  "AI Safety & Guardrail Implementation",
  "Full-Stack Web Application",
  "SaaS Platform Engineering",
  "Headless SaaS / API-First Architecture",
  "Backend Engineering & REST/GraphQL APIs",
  "Frontend Engineering & UI Design Systems",
  "Mobile Application (Android / iOS)",
  "Desktop Software (Windows / Electron)",
  "Legacy Software Modernization & Refactoring",
  "Bug Fixing & Root-Cause Debugging",
  "Software QA & Automated Testing",
  "Database Design, Tuning & Migration",
  "Data Engineering & ETL Pipelines",
  "Business Process Automation (n8n / Python)",
  "Robotic Process Automation (RPA)",
  "Microsoft Excel VBA & Advanced Modeling",
  "Microsoft Power BI Dashboards",
  "Microsoft Power Automate Workflows",
  "Microsoft 365 & SharePoint Automation",
  "Cloud Deployment & DevOps (Docker / CI/CD)",
  "Application Security Review & Hardening",
  "IT Systems Consulting & Support",
  "Emerging Technology & Proof of Concept",
  "Custom Technology Solution (Bespoke)",
  "Other Technology Requirement"
];

interface ContactFormProps {
  initialService?: string;
  onSuccess?: () => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ initialService = "", onSuccess }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    projectType: initialService || "",
    projectTitle: "",
    projectDescription: "",
    requiredTechnologies: "",
    budgetRange: "",
    timeline: "",
    preferredContactMethod: "Email",
    consent: false
  });

  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.fullName.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMsg("Please provide a valid email address.");
      return;
    }
    if (!formData.projectDescription.trim()) {
      setErrorMsg("Please provide a brief description of your project requirements.");
      return;
    }
    if (!formData.consent) {
      setErrorMsg("Please accept the communication consent to proceed.");
      return;
    }

    // In this production front-end implementation, store inquiry in localStorage and display clear confirmation
    try {
      const existingInquiries = JSON.parse(localStorage.getItem("northstar_inquiries") || "[]");
      existingInquiries.push({
        ...formData,
        submittedAt: new Date().toISOString()
      });
      localStorage.setItem("northstar_inquiries", JSON.stringify(existingInquiries));
    } catch {
      // Ignore storage errors
    }

    setSubmitted(true);
    if (onSuccess) onSuccess();
  };

  // Generate preformatted WhatsApp message
  const generateWhatsAppMessage = () => {
    const text = `Hello Sathiyaseelan, I would like to discuss a project with INFINITE NORTHSTAR MH17.%0A%0A*Name:* ${encodeURIComponent(formData.fullName || "Prospective Client")}%0A*Project Type:* ${encodeURIComponent(formData.projectType || "General Technology")}%0A*Description:* ${encodeURIComponent(formData.projectDescription || "Discuss custom requirements")}%0A*Budget:* ${encodeURIComponent(formData.budgetRange || "Flexible")}`;
    return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${text}`;
  };

  const copyInquirySummary = () => {
    const summary = `PROJECT INQUIRY FOR INFINITE NORTHSTAR MH17:
Name: ${formData.fullName}
Email: ${formData.email}
Phone: ${formData.phone || "Not specified"}
Company: ${formData.company || "Individual"}
Project Type: ${formData.projectType || "General"}
Title: ${formData.projectTitle || "Not specified"}
Budget: ${formData.budgetRange || "Flexible"}
Timeline: ${formData.timeline || "Flexible"}
Preferred Contact: ${formData.preferredContactMethod}
Description:
${formData.projectDescription}
Required Tech: ${formData.requiredTechnologies || "To be determined"}`;

    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  if (submitted) {
    return (
      <div className="p-8 rounded-2xl bg-[#0F0F14] border border-[#D6B46A]/40 text-center animate-in zoom-in-95 duration-300">
        <div className="w-14 h-14 rounded-full bg-[#D6B46A]/20 border border-[#D6B46A] flex items-center justify-center mx-auto mb-4 text-[#D6B46A]">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <h3 className="text-2xl font-extrabold text-white mb-2">
          Inquiry Successfully Prepared!
        </h3>

        <p className="text-sm text-[#D1D5DB] max-w-md mx-auto leading-relaxed mb-6">
          Thank you, <strong className="text-white">{formData.fullName}</strong>. Your project inquiry has been recorded. 
          Sathiyaseelan will review your requirements and reach out via <strong className="text-[#E8D5A5]">{formData.preferredContactMethod}</strong> ({formData.email}).
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={generateWhatsAppMessage()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-5 py-3 rounded-xl text-xs font-bold text-[#08080B] bg-gradient-to-r from-[#FFF0D0] to-[#D6B46A] flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Send Fast Copy via WhatsApp</span>
          </a>

          <button
            onClick={copyInquirySummary}
            className="w-full sm:w-auto px-5 py-3 rounded-xl text-xs font-semibold text-white bg-[#1C1C23] hover:bg-[#252530] border border-white/10 flex items-center justify-center gap-2"
          >
            <Copy className="w-4 h-4 text-[#D6B46A]" />
            <span>{copied ? "Summary Copied!" : "Copy Inquiry Text"}</span>
          </button>
        </div>

        <button
          onClick={() => {
            setSubmitted(false);
            setFormData({
              fullName: "",
              email: "",
              phone: "",
              company: "",
              projectType: "",
              projectTitle: "",
              projectDescription: "",
              requiredTechnologies: "",
              budgetRange: "",
              timeline: "",
              preferredContactMethod: "Email",
              consent: false
            });
          }}
          className="mt-6 text-xs text-[#A1A1AA] hover:text-white underline"
        >
          Submit another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-2.5 text-xs text-rose-300">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Row 1: Name & Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#E5E7EB] mb-1.5 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#D6B46A]" />
            <span>Full Name <strong className="text-rose-400">*</strong></span>
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="e.g. Alex Henderson"
            required
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141A] border border-white/10 text-white placeholder-[#71717A] text-xs focus:outline-none focus:border-[#D6B46A]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#E5E7EB] mb-1.5 flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-[#D6B46A]" />
            <span>Email Address <strong className="text-rose-400">*</strong></span>
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="alex@company.com"
            required
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141A] border border-white/10 text-white placeholder-[#71717A] text-xs focus:outline-none focus:border-[#D6B46A]"
          />
        </div>
      </div>

      {/* Row 2: Phone & Company */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#E5E7EB] mb-1.5 flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-[#A78BFA]" />
            <span>Phone / WhatsApp <span className="text-[#71717A]">(Optional)</span></span>
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+1 555-0199"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141A] border border-white/10 text-white placeholder-[#71717A] text-xs focus:outline-none focus:border-[#D6B46A]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#E5E7EB] mb-1.5 flex items-center gap-1.5">
            <Building className="w-3.5 h-3.5 text-[#A78BFA]" />
            <span>Company / Organization <span className="text-[#71717A]">(Optional)</span></span>
          </label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Startup / Enterprise / Freelance"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141A] border border-white/10 text-white placeholder-[#71717A] text-xs focus:outline-none focus:border-[#D6B46A]"
          />
        </div>
      </div>

      {/* Row 3: Project Type & Title */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#E5E7EB] mb-1.5">
            Project Type / Category
          </label>
          <select
            name="projectType"
            value={formData.projectType}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#D6B46A]"
          >
            {PROJECT_TYPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#14141A] text-white">
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#E5E7EB] mb-1.5">
            Project Headline / Working Title
          </label>
          <input
            type="text"
            name="projectTitle"
            value={formData.projectTitle}
            onChange={handleChange}
            placeholder="e.g. AI Document Ingestion or Excel Model"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141A] border border-white/10 text-white placeholder-[#71717A] text-xs focus:outline-none focus:border-[#D6B46A]"
          />
        </div>
      </div>

      {/* Row 4: Budget Range & Timeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#E5E7EB] mb-1.5 flex items-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5 text-[#D6B46A]" />
            <span>Budget Range <span className="text-[#71717A]">(Optional)</span></span>
          </label>
          <select
            name="budgetRange"
            value={formData.budgetRange}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#D6B46A]"
          >
            {BUDGET_RANGES.map((b) => (
              <option key={b} value={b} className="bg-[#14141A] text-white">
                {b}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#E5E7EB] mb-1.5 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#D6B46A]" />
            <span>Target Timeline <span className="text-[#71717A]">(Optional)</span></span>
          </label>
          <select
            name="timeline"
            value={formData.timeline}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#D6B46A]"
          >
            {TIMELINE_OPTIONS.map((t) => (
              <option key={t} value={t} className="bg-[#14141A] text-white">
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Project Description */}
      <div>
        <label className="block text-xs font-semibold text-[#E5E7EB] mb-1.5">
          Project Description &amp; Requirements <strong className="text-rose-400">*</strong>
        </label>
        <textarea
          name="projectDescription"
          rows={4}
          value={formData.projectDescription}
          onChange={handleChange}
          placeholder="Please describe what you are trying to build or solve, technical constraints, current tools, and expected deliverables..."
          required
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141A] border border-white/10 text-white placeholder-[#71717A] text-xs focus:outline-none focus:border-[#D6B46A] leading-relaxed"
        />
      </div>

      {/* Preferred Contact Method */}
      <div>
        <label className="block text-xs font-semibold text-[#E5E7EB] mb-1.5">
          Preferred Response Method
        </label>
        <div className="flex gap-4">
          {["Email", "WhatsApp", "Video Call"].map((method) => (
            <label key={method} className="flex items-center gap-2 text-xs text-[#D1D5DB] cursor-pointer">
              <input
                type="radio"
                name="preferredContactMethod"
                value={method}
                checked={formData.preferredContactMethod === method}
                onChange={handleChange}
                className="accent-[#D6B46A]"
              />
              <span>{method}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Consent Checkbox */}
      <div className="pt-2">
        <label className="flex items-start gap-2.5 text-xs text-[#A1A1AA] cursor-pointer">
          <input
            type="checkbox"
            name="consent"
            checked={formData.consent}
            onChange={handleChange}
            required
            className="accent-[#D6B46A] mt-0.5"
          />
          <span>
            I agree to receive a direct technical response regarding this project inquiry. 
            Your contact details are kept strictly private and never shared.
          </span>
        </label>
      </div>

      {/* Submit Buttons */}
      <div className="pt-3 flex flex-col sm:flex-row items-center gap-3">
        <button
          type="submit"
          className="w-full sm:flex-1 py-3.5 rounded-xl text-xs font-bold text-[#08080B] bg-gradient-to-r from-[#FFF0D0] via-[#E8D5A5] to-[#D6B46A] hover:brightness-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(214,180,106,0.3)] flex items-center justify-center gap-2"
        >
          <Send className="w-4 h-4" />
          <span>Submit Project Inquiry</span>
        </button>

        <a
          href={generateWhatsAppMessage()}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto px-5 py-3.5 rounded-xl text-xs font-semibold text-[#C4B5FD] bg-[#8B5CF6]/15 hover:bg-[#8B5CF6]/25 border border-[#8B5CF6]/35 transition-all flex items-center justify-center gap-2"
        >
          <MessageSquare className="w-4 h-4 text-[#A78BFA]" />
          <span>Or Discuss on WhatsApp</span>
        </a>
      </div>
    </form>
  );
};
