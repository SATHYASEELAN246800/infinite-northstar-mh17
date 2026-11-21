import { useState } from "react";
import { Navbar } from "./components/navigation/Navbar";
import { HeroSection } from "./components/hero/HeroSection";
import { ServiceExplorer } from "./components/services/ServiceExplorer";
import { SolutionsSection } from "./components/solutions/SolutionsSection";
import { SdlcSection } from "./components/sdlc/SdlcSection";
import { WhyUsSection } from "./components/why-us/WhyUsSection";
import { FounderSection } from "./components/founder/FounderSection";
import { TechStackSection } from "./components/tech-stack/TechStackSection";
import { ProjectsSection } from "./components/projects/ProjectsSection";
import { PricingSection } from "./components/pricing/PricingSection";
import { InsightsSection } from "./components/insights/InsightsSection";
import { FaqSection } from "./components/faqs/FaqSection";
import { ContactSection } from "./components/contact/ContactSection";
import { Footer } from "./components/footer/Footer";
import { ContactModal } from "./components/contact/ContactModal";
import { LegalModal } from "./components/legal/LegalModal";
import { StructuredData } from "./components/seo/StructuredData";
import { useScrollReveal } from "./hooks/useScrollReveal";

export function App() {
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Services");
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState<"privacy" | "terms" | "scope">("privacy");

  // Live Bidirectional Scroll Reveal Observer Hook
  useScrollReveal();

  const handleOpenContact = (serviceName?: string) => {
    setPrefilledService(serviceName || "");
    setContactModalOpen(true);
  };

  const handleOpenLegal = (tab: "privacy" | "terms" | "scope" = "privacy") => {
    setLegalModalTab(tab);
    setLegalModalOpen(true);
  };

  const handleSelectCategory = (category: string) => {
    setSelectedCategory(category);
  };

  return (
    <div className="min-h-screen text-[#FFFFFF] flex flex-col selection:bg-[#D6B46A]/30 selection:text-[#FFF5E1] relative">
      {/* GPU-Accelerated Fixed Cosmic Aurora Background */}
      <div 
        className="fixed inset-0 pointer-events-none -z-50 cosmic-aurora-bg transform-gpu" 
        aria-hidden="true" 
      />

      {/* Search Engine & AI Structured Data */}
      <StructuredData />

      {/* Global Navigation Header with Live Scroll Progress Bar */}
      <Navbar
        onOpenContact={handleOpenContact}
        onSelectCategory={handleSelectCategory}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <HeroSection onOpenContact={handleOpenContact} />

        {/* 2. Comprehensive Service Explorer */}
        <ServiceExplorer
          onOpenContact={handleOpenContact}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {/* 3. Problem-Solution Outcomes */}
        <SolutionsSection onOpenContact={handleOpenContact} />

        {/* 4. 7-Phase SDLC Methodology */}
        <SdlcSection />

        {/* 5. Why Choose INFINITE NORTHSTAR MH17 */}
        <WhyUsSection />

        {/* 6. Founder & CEO Profile: Sathiyaseelan */}
        <FounderSection onOpenContact={() => handleOpenContact("General Consultation with Founder")} />

        {/* 7. Technology Stack Showcase */}
        <TechStackSection />

        {/* 8. Projects & Engineering Prototypes */}
        <ProjectsSection onOpenContact={handleOpenContact} />

        {/* 9. Transparent Engagement & Pricing Models */}
        <PricingSection onOpenContact={handleOpenContact} />

        {/* 10. Northstar Insights & Technical Thought Leadership */}
        <InsightsSection onOpenContact={handleOpenContact} />

        {/* 11. Frequently Asked Questions (AEO & GEO) */}
        <FaqSection />

        {/* 12. Contact & Project Inquiry System */}
        <ContactSection />
      </main>

      {/* Global Footer */}
      <Footer
        onOpenContact={handleOpenContact}
        onOpenLegal={handleOpenLegal}
        onSelectCategory={handleSelectCategory}
      />

      {/* Quick Launch Contact & Inquiry Modal */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        prefilledService={prefilledService}
      />

      {/* Legal & Privacy Policy Modal */}
      <LegalModal
        isOpen={legalModalOpen}
        onClose={() => setLegalModalOpen(false)}
        defaultTab={legalModalTab}
      />
    </div>
  );
}

export default App;
