export interface SdlcPhase {
  number: string;
  phase: string;
  name: string;
  duration: string;
  summary: string;
  activities: string[];
  deliverables: string[];
  keyHighlight: string;
}

export const SDLC_PHASES: SdlcPhase[] = [
  {
    number: "01",
    phase: "Phase 1",
    name: "DISCOVER",
    duration: "Day 1 – 3",
    summary: "Deep immersion into your technological requirement, core business challenge, workflows, constraints, and target outcomes.",
    activities: [
      "Requirements gathering & stakeholder alignment",
      "Analysis of current systems, technical debt & limitations",
      "Identification of functional & non-functional requirements",
      "Scope boundary definition & success criteria agreement"
    ],
    deliverables: [
      "Project Scope Document",
      "Functional Requirements Specification (FRS)",
      "Technical Feasibility Matrix"
    ],
    keyHighlight: "Clear expectations from day one—zero ambiguity, zero scope bloat."
  },
  {
    number: "02",
    phase: "Phase 2",
    name: "ANALYZE & PLAN",
    duration: "Day 3 – 6",
    summary: "Rigorous technical planning, evaluating computational feasibility, architectural trade-offs, and tool selection.",
    activities: [
      "Technology stack evaluation (languages, frameworks, DBs)",
      "Data readiness audit & privacy constraint review",
      "Architectural trade-off analysis (Cloud vs. Local, Monolith vs. Microservices)",
      "Milestone breakdown & delivery roadmap design"
    ],
    deliverables: [
      "System Architecture Blueprint",
      "Technology Selection Rationale",
      "Project Delivery Timeline with Milestones"
    ],
    keyHighlight: "Selecting the right tool for the job—not just the trendiest one."
  },
  {
    number: "03",
    phase: "Phase 3",
    name: "DESIGN",
    duration: "Week 2",
    summary: "Translating requirements into concrete system architectures, database schemas, API specs, and intuitive UI wireframes.",
    activities: [
      "Relational schema modeling & ERD generation",
      "REST / GraphQL API contract specification (OpenAPI)",
      "Interactive UI/UX component wireframes & user journeys",
      "Security boundary & access control modeling"
    ],
    deliverables: [
      "Database ERD & Normalized Schemas",
      "OpenAPI / Swagger API Contract Specifications",
      "Interactive Frontend Prototypes & Design System"
    ],
    keyHighlight: "Solid foundations save weeks of rewrites later in development."
  },
  {
    number: "04",
    phase: "Phase 4",
    name: "BUILD & DEVELOP",
    duration: "Week 2 – 4+",
    summary: "Iterative, full-stack software and AI engineering adhering to clean code principles, modularity, and continuous integration.",
    activities: [
      "Frontend UI engineering with modern React & TypeScript",
      "Backend API development & database integration",
      "AI agent orchestration, RAG indexing & prompt engineering",
      "Workflow automation scripting & webhook consumers"
    ],
    deliverables: [
      "Clean, Modular Application Codebase",
      "Integrated Database Migrations & Seed Data",
      "Containerized Docker Development Environment"
    ],
    keyHighlight: "Direct founder-led craftsmanship—no bureaucratic delegation layers."
  },
  {
    number: "05",
    phase: "Phase 5",
    name: "TEST & VERIFY",
    duration: "Week 4+",
    summary: "Multidimensional quality assurance including functional testing, automated E2E tests, AI hallucination audits, and performance profiling.",
    activities: [
      "Automated unit, integration, and E2E browser testing",
      "API performance, load testing & query latency profiling",
      "AI output evaluation & guardrail verification",
      "Cross-device, OS, and mobile compatibility testing"
    ],
    deliverables: [
      "Automated Test Suites Integrated in CI/CD",
      "Performance & Latency Benchmark Reports",
      "Quality Assurance Sign-Off & Bug Remediation Log"
    ],
    keyHighlight: "Software is only ready when it proves itself resilient under stress."
  },
  {
    number: "06",
    phase: "Phase 6",
    name: "DEPLOY",
    duration: "Deployment Day",
    summary: "Smooth production implementation into your preferred cloud host, on-premise hardware, or local workstation environment.",
    activities: [
      "Production cloud or on-premise server provisioning",
      "SSL/TLS certificate configuration & DNS routing",
      "Automated CI/CD deployment pipeline enablement",
      "Environment variable validation & secrets lockdown"
    ],
    deliverables: [
      "Live Production System / Deployed Software",
      "Automated Deployment Pipeline (.github/workflows)",
      "Deployment Runbook & Environment Documentation"
    ],
    keyHighlight: "Zero-downtime, predictable, and reproducible releases every time."
  },
  {
    number: "07",
    phase: "Phase 7",
    name: "SUPPORT & IMPROVE",
    duration: "Ongoing",
    summary: "Post-launch maintenance, health monitoring, telemetry tracking, and iterative feature scaling based on real-world usage.",
    activities: [
      "Proactive error logging & uptime monitoring",
      "Periodic security patching & dependency upgrades",
      "Performance tuning as database records expand",
      "Collaborative planning for next-generation features"
    ],
    deliverables: [
      "System Health Monitoring Dashboard",
      "Maintenance Logs & Upgrade Releases",
      "Direct Founder Technical Support Access"
    ],
    keyHighlight: "Long-term partnership ensuring your technology stays sharp."
  }
];
