export interface EngagementModel {
  id: string;
  title: string;
  bestFor: string;
  scopeStyle: string;
  timeline: string;
  features: string[];
  recommendedBadge?: string;
}

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: "fixed-scope",
    title: "Fixed-Scope Deliverable",
    bestFor: "Projects with crystal-clear specifications, defined features, and firm deadlines.",
    scopeStyle: "Clearly bounded scope & deliverables",
    timeline: "2 to 6 Weeks (Scope Dependent)",
    features: [
      "Rigid Functional Requirements Specification (FRS)",
      "Fixed milestone payments tied to verifiable deliveries",
      "Comprehensive QA, testing & documentation included",
      "Post-launch bug fix warranty period"
    ]
  },
  {
    id: "prototype-mvp-sprint",
    title: "Prototype & MVP Sprint",
    bestFor: "Startups and innovators needing rapid proof-of-concept validation to test ideas or demo to investors.",
    scopeStyle: "Fast-paced agile sprint focused on core value",
    timeline: "1 to 3 Weeks",
    recommendedBadge: "Popular for Innovators",
    features: [
      "Rapid architectural scaffolding & core feature implementation",
      "Functional working prototype ready for user testing",
      "Clean modular code ready for seamless production scaling",
      "Direct daily technical alignment with the founder"
    ]
  },
  {
    id: "automation-package",
    title: "Intelligent Automation Package",
    bestFor: "Businesses seeking to eliminate repetitive data entry, spreadsheet consolidation, or manual workflows.",
    scopeStyle: "Process-specific automation deployment",
    timeline: "3 to 10 Days",
    features: [
      "Targeted process mapping & API/data connection",
      "Custom Python, n8n, or Excel VBA script implementation",
      "Automated error alerts & exception notification triggers",
      "Complete handover runbook and operator walkthrough"
    ]
  },
  {
    id: "technical-consultation",
    title: "Technical Consultation & Architecture Review",
    bestFor: "Teams seeking expert guidance on AI feasibility, system design, security, or debugging complex issues.",
    scopeStyle: "Advisory sessions & structured audit reports",
    timeline: "Session-based / On-demand",
    features: [
      "Deep-dive technical review of your existing architecture",
      "Objective AI feasibility analysis & technology selection",
      "Actionable recommendations for performance & security",
      "Detailed written architecture advisory report"
    ]
  },
  {
    id: "retainer-maintenance",
    title: "Maintenance & Continuous Evolution",
    bestFor: "Ongoing technical support, database tuning, feature additions, and proactive reliability monitoring.",
    scopeStyle: "Predictable monthly engineering allocation",
    timeline: "Monthly Retainer",
    features: [
      "Dedicated priority engineering hours each month",
      "Proactive dependency updates, security patches & backups",
      "Rapid bug resolution and performance optimization",
      "Direct technical liaison for your team"
    ]
  }
];

export const BUDGET_RANGES = [
  "Select a budget range (Optional)",
  "Under $1,000 / Small Task / Consultation",
  "$1,000 – $3,000 / Focused Automation or Mini-Project",
  "$3,000 – $7,500 / MVP / Custom Application Module",
  "$7,500 – $15,000 / Comprehensive Full-Stack or AI Solution",
  "$15,000+ / Extensive Digital Platform Architecture",
  "Flexible / To Be Determined based on Scope"
];

export const TIMELINE_OPTIONS = [
  "Select estimated timeline",
  "Urgent (Within 1-2 weeks)",
  "Standard (2-4 weeks)",
  "Medium-Term (1-2 months)",
  "Long-Term / Phased Roadmap",
  "Flexible / Open to discussion"
];
