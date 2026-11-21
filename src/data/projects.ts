export interface ProjectItem {
  id: string;
  name: string;
  statusLabel: "Active Solution" | "Engineering Prototype" | "Lab Experiment" | "Concept Architecture";
  category: "AI & Agents" | "Software & SaaS" | "Automation & Data" | "Productivity & Tools";
  shortSummary: string;
  fullDescription: string;
  highlights: string[];
  technologies: string[];
  metrics: { label: string; value: string }[];
  githubUrl?: string;
  demoUrl?: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "proj-northstar-agentic-rag",
    name: "Northstar Autonomous Multi-Agent RAG Engine",
    statusLabel: "Engineering Prototype",
    category: "AI & Agents",
    shortSummary: "A multi-agent retrieval system that plans search queries, verifies source citations, and filters hallucinations.",
    fullDescription: "Built with LangGraph and FastAPI, this system simulates an autonomous research team. One agent breaks down complex user queries into sub-questions, a retrieval agent performs hybrid dense-sparse vector searches against indexed PDFs, and a critique agent checks that all assertions are directly backed by verified text citations before generating the final response.",
    highlights: [
      "Dynamic multi-step query planning with LangGraph state machines",
      "Hybrid dense (vector embeddings) + sparse (BM25) search with re-ranking",
      "Strict citation linking providing exact document page provenance",
      "Human-in-the-loop review mode for critical verification workflows"
    ],
    technologies: ["LangGraph", "Python", "FastAPI", "Qdrant", "Sentence-Transformers", "React"],
    metrics: [
      { label: "Citation Fidelity", value: "99.8%" },
      { label: "Retrieval Latency", value: "< 850ms" },
      { label: "Architecture", value: "Multi-Agent Graph" }
    ]
  },
  {
    id: "proj-sovereign-local-ai",
    name: "SovereignLLM: Private Local AI Workstation",
    statusLabel: "Lab Experiment",
    category: "AI & Agents",
    shortSummary: "A completely offline, zero-cloud-fee desktop assistant powered by quantized open-source language models.",
    fullDescription: "Designed for high-privacy environments such as legal, medical, or internal proprietary business operations. SovereignLLM runs quantized 7B and 8B parameter models locally via Ollama with GPU/CPU acceleration. It includes a native desktop interface with local SQLite persistence and local document vectorization.",
    highlights: [
      "100% on-premise execution with zero external network transmission",
      "Runs smoothly on consumer hardware with 16GB RAM using 4-bit GGUF quantization",
      "Local document drag-and-drop indexing via in-memory vector storage",
      "Extensible Python tool-calling interface for local file organization"
    ],
    technologies: ["Ollama", "Python", "FastAPI", "React", "Tailwind CSS", "SQLite"],
    metrics: [
      { label: "External Data Leakage", value: "0% (Air-Gapped)" },
      { label: "API Cost", value: "$0.00 / month" },
      { label: "Memory Footprint", value: "~5.5 GB RAM" }
    ]
  },
  {
    id: "proj-omniflow-automation",
    name: "OmniFlow: Event-Driven Webhook & Data Router",
    statusLabel: "Active Solution",
    category: "Automation & Data",
    shortSummary: "A resilient, self-hosted automation service that captures webhooks, cleans records, and synchronizes cross-platform databases.",
    fullDescription: "OmniFlow acts as an intelligent intermediary between disparate business tools. When an event fires (e.g., a new contact form, Stripe payment, or inventory change), OmniFlow validates cryptographic signatures, applies data normalization rules, handles retries, and synchronizes downstream systems without data loss.",
    highlights: [
      "Cryptographic webhook signature verification and replay prevention",
      "Automatic exponential backoff retries with dead-letter queue (DLQ) logging",
      "Instant Slack / WhatsApp notification alerts on anomalous payload events",
      "Dockerized microservice deployment ready for any Linux VPS"
    ],
    technologies: ["Node.js", "TypeScript", "Express", "Redis", "PostgreSQL", "Docker"],
    metrics: [
      { label: "Throughput", value: "1,200 req/sec" },
      { label: "Retry Success Rate", value: "99.9%" },
      { label: "Deployment", value: "Docker / VPS" }
    ]
  },
  {
    id: "proj-finpulse-excel-powerbi",
    name: "FinPulse: Automated Spreadsheet & Power BI Engine",
    statusLabel: "Active Solution",
    category: "Productivity & Tools",
    shortSummary: "An integrated Excel and Power BI data pipeline converting multi-branch spreadsheets into live financial dashboards.",
    fullDescription: "Replaced hours of monthly manual report assembly with an automated pipeline. Financial team members drop raw transaction sheets into a watched directory; Power Query automatically cleans and validates accounts, and a synchronized Power BI semantic model updates executive KPIs with interactive forecasting filters.",
    highlights: [
      "Automated multi-file consolidation eliminating manual VLOOKUP formulas",
      "Comprehensive DAX measures for Year-over-Year and variance analysis",
      "Interactive executive dashboards with dynamic slicers and scenario modeling",
      "One-click refresh requiring zero technical expertise from business users"
    ],
    technologies: ["Microsoft Excel", "Power Query", "Power BI", "DAX", "VBA"],
    metrics: [
      { label: "Consolidation Time", value: "Reduced 95%" },
      { label: "Data Integrity Check", value: "Automated Rules" },
      { label: "File Size Reduction", value: "65% Smaller" }
    ]
  },
  {
    id: "proj-hyperscale-api-gateway",
    name: "HyperScale REST Gateway & Security Middleware",
    statusLabel: "Concept Architecture",
    category: "Software & SaaS",
    shortSummary: "A lightweight API gateway featuring JWT authentication, sliding-window rate limiting, and automated telemetry.",
    fullDescription: "An architectural blueprint and reference implementation for protecting microservice backends. Features token authentication with asymmetric RSA keys, Redis-backed sliding-window rate limiters to prevent DDoS and API abuse, and structured JSON logging compatible with modern monitoring stacks.",
    highlights: [
      "Sub-millisecond authentication verification overhead",
      "Distributed rate limiting per IP and API key using Redis sorted sets",
      "Automated CORS and security header enforcement (HSTS, CSP)",
      "Zero-dependency core design for minimal container attack surface"
    ],
    technologies: ["Node.js", "TypeScript", "Redis", "Docker", "JWT", "Jest"],
    metrics: [
      { label: "Middleware Latency", value: "< 0.9ms" },
      { label: "Security Level", value: "OWASP Hardened" },
      { label: "Test Coverage", value: "94% Unit Tested" }
    ]
  },
  {
    id: "proj-docuparse-ocr-pipeline",
    name: "DocuParse: Multimodal Invoice & PDF Extraction Suite",
    statusLabel: "Engineering Prototype",
    category: "Automation & Data",
    shortSummary: "Automated optical extraction and schema normalization for complex tabular invoices and multi-page receipts.",
    fullDescription: "Built to solve the administrative pain of unstructured documents. Combines high-resolution image preprocessing (deskewing, binarization) with PaddleOCR and lightweight Vision-LLM parsing. Normalizes extracted line items, tax IDs, and totals into structured JSON, ready for database insertion or Excel export.",
    highlights: [
      "Multi-page table detection and cell boundary reconstruction",
      "Confidence scoring per extracted field with human verification flags",
      "Direct export to Excel (.xlsx) and REST API JSON responses",
      "Containerized deployment supporting both CPU and GPU execution"
    ],
    technologies: ["Python", "FastAPI", "PaddleOCR", "OpenCV", "OpenPyXL", "React"],
    metrics: [
      { label: "Field Accuracy", value: "98.7%" },
      { label: "Avg Processing Time", value: "1.4s / page" },
      { label: "Format Support", value: "PDF, PNG, JPG, TIFF" }
    ]
  }
];
