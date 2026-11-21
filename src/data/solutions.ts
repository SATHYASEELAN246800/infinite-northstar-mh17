export interface SolutionStory {
  id: string;
  title: string;
  category: string;
  problem: string;
  solution: string;
  impactMetrics: { label: string; value: string }[];
  technologies: string[];
}

export const SOLUTIONS_DATA: SolutionStory[] = [
  {
    id: "sol-automation-streamline",
    title: "Eliminating 20+ Hours of Weekly Manual Data Entry",
    category: "Workflow Automation",
    problem: "Operational teams spent hours copying client invoices and order details between web portals, email attachments, and legacy ERP databases, creating frequent data entry errors and backlog delays.",
    solution: "Engineered an event-driven automation pipeline using Python and self-hosted n8n webhooks. Invoices are parsed, validated against schema rules, and pushed directly into target databases with instant Slack alerts upon exceptions.",
    impactMetrics: [
      { label: "Manual Effort Reduction", value: "92%" },
      { label: "Data Ingestion Speed", value: "< 3 seconds" },
      { label: "Error Rate Reduction", value: "99.4%" }
    ],
    technologies: ["Python", "n8n", "REST APIs", "PostgreSQL", "Docker"]
  },
  {
    id: "sol-private-local-ai",
    title: "Deploying Private Offline AI for Sensitive Documents",
    category: "Local AI & RAG",
    problem: "A specialized consultancy needed LLM summarization and intelligent search across confidential client contracts, but corporate privacy policies strictly prohibited sending proprietary data to third-party cloud APIs.",
    solution: "Architected a 100% on-premise private AI workstation running quantized open-source models (Ollama/Llama-3) coupled with a local Qdrant vector database, enabling citation-grounded RAG completely isolated from the Internet.",
    impactMetrics: [
      { label: "External Data Leakage", value: "Zero (100% Offline)" },
      { label: "Recurring Token Fees", value: "$0.00 / month" },
      { label: "Query Response Time", value: "~1.2s locally" }
    ],
    technologies: ["Ollama", "Qdrant", "Python", "LangChain", "FastAPI", "React"]
  },
  {
    id: "sol-legacy-modernization",
    title: "Modernizing a Fragile Monolith with Zero Downtime",
    category: "Software Engineering",
    problem: "A critical 8-year-old monolithic software system was crashing under peak loads. Outdated dependencies made adding new features a high-risk gamble, yet a complete rewrite would freeze business operations for months.",
    solution: "Applied the Strangler Fig modernization pattern: encapsulated the legacy database behind a clean TypeScript/Node.js API facade, carved out high-load services into isolated microservices, and migrated frontends to responsive React.",
    impactMetrics: [
      { label: "Downtime during Migration", value: "Zero Hours" },
      { label: "API Latency Improvement", value: "68% Faster" },
      { label: "Feature Delivery Cycle", value: "3x Acceleration" }
    ],
    technologies: ["TypeScript", "Node.js", "Docker", "PostgreSQL", "React", "Nginx"]
  },
  {
    id: "sol-excel-powerbi-engine",
    title: "Transforming Slow Spreadsheets into a Power BI Engine",
    category: "Microsoft & Productivity",
    problem: "Business managers relied on 50MB Excel workbooks burdened by thousands of volatile VLOOKUP formulas. Files took minutes to open, crashed regularly, and consolidating regional sheets consumed an entire work day every month.",
    solution: "Redesigned the data architecture using Power Query for automated multi-file ingestion and dynamic array formulas. Built an interactive Power BI semantic model that refreshes in one click and provides instant executive KPI visibility.",
    impactMetrics: [
      { label: "File Open & Refresh Time", value: "From 8 mins to 12s" },
      { label: "Monthly Reporting Time", value: "Reduced from 1 day to 5 mins" },
      { label: "Model Crash Frequency", value: "0 Crashes" }
    ],
    technologies: ["Excel VBA", "Power Query", "Power BI", "DAX", "Python"]
  },
  {
    id: "sol-agentic-multistep",
    title: "Autonomous Multi-Agent Research & Verification Suite",
    category: "Agentic AI",
    problem: "Analysts were overwhelmed by the manual repetition of cross-referencing industry publications, verifying regulatory updates, and synthesizing standardized brief summaries.",
    solution: "Engineered a collaborative multi-agent workflow (LangGraph) where specialized AI agents plan research queries, browse verified data sources, critique drafted summaries, and cite sources before handing off to a human reviewer.",
    impactMetrics: [
      { label: "Brief Generation Time", value: "From 4 hours to 10 mins" },
      { label: "Fact-Check Citation Accuracy", value: "100% Backed" },
      { label: "Analyst Throughput", value: "400% Increase" }
    ],
    technologies: ["LangGraph", "Python", "FastAPI", "Anthropic Claude API", "ChromaDB"]
  },
  {
    id: "sol-document-ocr-pipeline",
    title: "Sub-Second Ingestion for Multilingual Invoices & Forms",
    category: "Document Processing",
    problem: "An administrative department received thousands of paper invoices, receipts, and forms in varying formats, requiring manual typing into accounting software.",
    solution: "Developed an automated OCR and Vision-LLM extraction pipeline that ingests uploaded PDFs or scans, extracts key-value fields and tabular line items with confidence scoring, and exports clean normalized records.",
    impactMetrics: [
      { label: "Processing Speed per Doc", value: "< 1.5 seconds" },
      { label: "Field Extraction Accuracy", value: "98.7%" },
      { label: "Backlog Elimination", value: "100% Resolved" }
    ],
    technologies: ["PaddleOCR", "OpenCV", "Python", "FastAPI", "React", "PostgreSQL"]
  }
];
