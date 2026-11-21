export interface TechItem {
  name: string;
  category: "Languages" | "Frontend" | "Backend" | "AI & ML" | "Data & DB" | "DevOps & Cloud" | "Automation & Tools";
  proficiency: "Production" | "Advanced" | "Proficient";
  description: string;
  popularFor: string;
}

export const TECH_CATEGORIES = [
  "All Stacks",
  "Languages",
  "Frontend",
  "Backend",
  "AI & ML",
  "Data & DB",
  "DevOps & Cloud",
  "Automation & Tools"
] as const;

export type TechCategory = typeof TECH_CATEGORIES[number];

export const TECHNOLOGIES_DATA: TechItem[] = [
  // Languages
  {
    name: "Python",
    category: "Languages",
    proficiency: "Production",
    description: "Primary language for AI, machine learning, data engineering, backend APIs, and automation scripts.",
    popularFor: "AI Agents, PyTorch, FastAPI, Automation, Pandas"
  },
  {
    name: "TypeScript",
    category: "Languages",
    proficiency: "Production",
    description: "Strictly typed language for resilient full-stack applications, modern frontends, and Node backends.",
    popularFor: "React, Next.js, Node.js, Type-Safe Backends"
  },
  {
    name: "JavaScript (ESNext)",
    category: "Languages",
    proficiency: "Production",
    description: "High-performance asynchronous runtime for modern web ecosystems and event-driven architectures.",
    popularFor: "Browser APIs, WebSockets, Interactive UI"
  },
  {
    name: "SQL",
    category: "Languages",
    proficiency: "Production",
    description: "Relational database querying, complex joins, window functions, indexing, and performance tuning.",
    popularFor: "PostgreSQL, MySQL, SQLite, Data Analysis"
  },
  {
    name: "C / C++",
    category: "Languages",
    proficiency: "Proficient",
    description: "Systems programming, algorithm optimization, and hardware-accelerated computer vision bindings.",
    popularFor: "OpenCV, High-Performance Prototypes, Embedded"
  },
  {
    name: "Bash & PowerShell",
    category: "Languages",
    proficiency: "Production",
    description: "Automated shell scripting, server administration, deployment automation, and OS tasks.",
    popularFor: "Linux Admin, Windows Automation, CI/CD"
  },

  // Frontend
  {
    name: "React 19",
    category: "Frontend",
    proficiency: "Production",
    description: "Component-driven user interface architecture with modern hooks, suspense, and state management.",
    popularFor: "SaaS Dashboards, Interactive Web Apps, Portals"
  },
  {
    name: "Next.js",
    category: "Frontend",
    proficiency: "Production",
    description: "Hybrid server/client rendering framework for SEO-optimized platforms and scalable full-stack apps.",
    popularFor: "SEO Web Apps, Server Components, API Routes"
  },
  {
    name: "Vite",
    category: "Frontend",
    proficiency: "Production",
    description: "Next-generation ultra-fast frontend build tooling and hot module replacement.",
    popularFor: "SPA Architecture, Instant HMR, Modern Bundling"
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    proficiency: "Production",
    description: "Utility-first modern CSS framework enabling bespoke, responsive dark-mode interfaces.",
    popularFor: "Design Systems, Glassmorphism, Responsive UI"
  },

  // Backend
  {
    name: "FastAPI",
    category: "Backend",
    proficiency: "Production",
    description: "High-performance asynchronous Python web framework with auto-generated OpenAPI documentation.",
    popularFor: "AI Backends, Microservices, Async APIs"
  },
  {
    name: "Node.js & Express",
    category: "Backend",
    proficiency: "Production",
    description: "Event-driven, non-blocking I/O runtime for scalable REST and GraphQL microservices.",
    popularFor: "Webhooks, API Gateways, Real-Time Sockets"
  },
  {
    name: "Django & Flask",
    category: "Backend",
    proficiency: "Advanced",
    description: "Robust Python web frameworks for enterprise data backends and administrative portals.",
    popularFor: "Custom CRM Backends, Admin Portals"
  },

  // AI & ML
  {
    name: "PyTorch",
    category: "AI & ML",
    proficiency: "Advanced",
    description: "Deep learning framework for training, fine-tuning, and deploying modern neural networks.",
    popularFor: "Neural Nets, Computer Vision, Transformers"
  },
  {
    name: "LangGraph & LangChain",
    category: "AI & ML",
    proficiency: "Production",
    description: "Stateful multi-agent orchestration, tool calling, memory management, and reasoning loops.",
    popularFor: "Agentic AI, Multi-Agent Systems, Autonomous Workflows"
  },
  {
    name: "Ollama & vLLM",
    category: "AI & ML",
    proficiency: "Production",
    description: "High-throughput local LLM inference engines for on-premise, privacy-preserving AI models.",
    popularFor: "Private Local AI, Quantized 4-bit/8-bit Models"
  },
  {
    name: "Hugging Face & Transformers",
    category: "AI & ML",
    proficiency: "Advanced",
    description: "State-of-the-art pretrained models for NLP, vision, audio, and parameter-efficient fine-tuning.",
    popularFor: "LoRA, PEFT, Embeddings, Tokenizers"
  },
  {
    name: "OpenCV",
    category: "AI & ML",
    proficiency: "Advanced",
    description: "Real-time computer vision library for image processing, filtering, edge detection, and OCR.",
    popularFor: "Document Processing, Inspection, Vision Pipelines"
  },

  // Data & DB
  {
    name: "PostgreSQL & PGvector",
    category: "Data & DB",
    proficiency: "Production",
    description: "Enterprise-grade relational database with ACID compliance, JSONB, and vector search extensions.",
    popularFor: "Primary Application DB, RAG Vector Search"
  },
  {
    name: "MongoDB",
    category: "Data & DB",
    proficiency: "Advanced",
    description: "Flexible document database for unstructured datasets, rapid prototyping, and dynamic schemas.",
    popularFor: "Content Repositories, Event Logging"
  },
  {
    name: "Redis",
    category: "Data & DB",
    proficiency: "Production",
    description: "In-memory data store for sub-millisecond caching, session management, and task queuing.",
    popularFor: "API Caching, Rate Limiting, Celery/BullMQ"
  },
  {
    name: "SQLite",
    category: "Data & DB",
    proficiency: "Production",
    description: "Zero-configuration, lightweight embedded database for desktop software and local AI apps.",
    popularFor: "Offline Desktop Apps, Local Storage, Embedded"
  },
  {
    name: "Pandas & NumPy",
    category: "Data & DB",
    proficiency: "Production",
    description: "Fundamental libraries for high-performance tabular manipulation, data cleaning, and ETL.",
    popularFor: "Data Engineering, Analytics, Spreadsheet ETL"
  },

  // DevOps & Cloud
  {
    name: "Docker & Docker Compose",
    category: "DevOps & Cloud",
    proficiency: "Production",
    description: "Containerization standard ensuring reproducible environments from development to production.",
    popularFor: "Microservices, Portable AI, Deployment"
  },
  {
    name: "GitHub Actions",
    category: "DevOps & Cloud",
    proficiency: "Production",
    description: "Automated continuous integration and delivery pipelines for testing, building, and publishing.",
    popularFor: "Automated Testing, Production Releases"
  },
  {
    name: "Linux (Ubuntu / Debian)",
    category: "DevOps & Cloud",
    proficiency: "Production",
    description: "Rock-solid server operating system, systemd services, security hardening, and process management.",
    popularFor: "Cloud VPS, Nginx Reverse Proxies, SSL"
  },
  {
    name: "Cloudflare & Nginx",
    category: "DevOps & Cloud",
    proficiency: "Production",
    description: "Edge CDN, DNS management, DDoS protection, reverse proxy routing, and SSL termination.",
    popularFor: "Fast DNS, Edge Caching, Web Security"
  },

  // Automation & Productivity
  {
    name: "n8n",
    category: "Automation & Tools",
    proficiency: "Production",
    description: "Self-hostable workflow automation platform with multi-service webhook nodes and code blocks.",
    popularFor: "Zero-Cost Cloud Automation, Webhooks"
  },
  {
    name: "Microsoft Excel & VBA",
    category: "Automation & Tools",
    proficiency: "Production",
    description: "Advanced spreadsheet modeling, custom macro automation, Power Query ETL, and formulas.",
    popularFor: "Custom Business Models, Automated Reports"
  },
  {
    name: "Power BI",
    category: "Automation & Tools",
    proficiency: "Advanced",
    description: "Interactive visual analytics, DAX modeling, and executive KPI reporting.",
    popularFor: "Business Intelligence, Data Storytelling"
  },
  {
    name: "Power Automate",
    category: "Automation & Tools",
    proficiency: "Advanced",
    description: "Microsoft 365 workflow automation for email processing, approvals, and SharePoint.",
    popularFor: "Enterprise Approval Flows, M365 Sync"
  }
];
