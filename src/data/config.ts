export interface BrandConfig {
  companyName: string;
  brandCategory: string;
  founderName: string; // Must always be Sathiyaseelan
  founderTitle: string;
  founderHeadline: string;
  founderBio: string[];
  primaryTagline: string;
  alternativeTagline: string;
  primaryPositioning: string;
  brandStatement: string;
  supportingStatement: string;
  brandPhilosophy: string;
  brandVision: string;
  brandMission: string;
  brandPromise: string;
  trustStatement: string;
  contactEmail: string;
  contactPhone: string;
  whatsappNumber: string; // international format without + or spaces for wa.me link
  whatsappDisplay: string;
  whatsappDefaultMessage: string;
  locationArea: string; // General service reach
  socialLinks: {
    github: string;
    linkedin: string;
    twitter: string;
  };
}

export const BRAND_CONFIG: BrandConfig = {
  companyName: "INFINITE NORTHSTAR MH17",
  brandCategory: "AI | Software | Automation | IT | Digital Technology | Engineering | Innovation",
  founderName: "Sathiyaseelan",
  founderTitle: "Founder & CEO",
  founderHeadline: "Driven by Technology. Guided by Vision.",
  founderBio: [
    "INFINITE NORTHSTAR MH17 is founded and led by Sathiyaseelan, an independent multidisciplinary technology specialist focused on Artificial Intelligence, software engineering, intelligent automation, modern digital infrastructures, and practical technical problem-solving.",
    "The firm explores an expansive spectrum of AI and software capabilities, combining end-to-end full-stack development, agentic workflows, systems integration, legacy modernization, and productivity-focused engineering to address diverse technology requirements.",
    "Driven by the belief in 'Infinite possibilities through intelligent technology,' Sathiyaseelan provides direct technical engagement, agile execution, and customized digital solutions tailored to the precise needs of startups, businesses, professionals, and forward-thinking innovators."
  ],
  primaryTagline: "Navigate the Future. Build Beyond Limits.",
  alternativeTagline: "One Technology Vision. Infinite Possibilities.",
  primaryPositioning: "A Multi-Disciplinary AI, Software & Digital Technology Solutions Provider.",
  brandStatement: "From Artificial Intelligence and Software Engineering to Automation, Digital Infrastructure, Business Technology and Intelligent Systems, we transform technological requirements into practical, customized solutions.",
  supportingStatement: "AI. Software. Automation. Engineering. Digital Innovation.",
  brandPhilosophy: "Infinite possibilities through intelligent technology.",
  brandVision: "To explore the limitless possibilities of technology and transform ideas, problems and opportunities into intelligent, practical and innovative digital solutions.",
  brandMission: "To deliver customized AI, software, automation and technology solutions that help individuals, businesses, organizations and institutions improve their capabilities, simplify workflows and build smarter digital systems.",
  brandPromise: "Broad Technology Expertise. Customized Solutions. Intelligent Execution.",
  trustStatement: "Multidisciplinary Technology Solutions | Independent | Customized",
  contactEmail: "contact@infinitenorthstar.com",
  contactPhone: "+1 (Configurable via config.ts)",
  whatsappNumber: "1234567890", // Owner updates this single field with their phone number (e.g. 919876543210)
  whatsappDisplay: "+1 (Configure in config.ts)",
  whatsappDefaultMessage: "Hello INFINITE NORTHSTAR MH17, I would like to discuss a technology project.",
  locationArea: "Tamil Nadu, India • Global Remote & Custom Delivery",
  socialLinks: {
    github: "https://github.com/SATHYASEELAN246800",
    linkedin: "https://linkedin.com/in/",
    twitter: "https://twitter.com/"
  }
};
