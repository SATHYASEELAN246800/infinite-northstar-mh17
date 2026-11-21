export interface ServiceItem {
  id: string;
  name: string;
  domain: string; // e.g. "Artificial Intelligence", "Software Engineering", "IT & Infrastructure", "Automation", etc.
  category: string;
  badge?: string;
  shortDesc: string;
  longDesc: string;
  covers: string[];
  problemsSolved: string[];
  deliverables: string[];
  technologies: string[];
  relatedServices: string[];
  faq: { question: string; answer: string }[];
}

export const SERVICE_DOMAINS = [
  "All Services",
  "Artificial Intelligence",
  "Software Engineering",
  "IT & Infrastructure",
  "DevOps & Cloud",
  "Data & Database",
  "Cybersecurity",
  "QA & Testing",
  "Automation",
  "Microsoft & Productivity",
  "Web & UI/UX",
  "APIs & Integration",
  "Emerging & Custom Tech"
] as const;

export type ServiceDomain = typeof SERVICE_DOMAINS[number];

export const SERVICES_DATA: ServiceItem[] = [
  // --- 8. ARTIFICIAL INTELLIGENCE ---
  {
    id: "ai-consulting-strategy",
    name: "AI Strategy & Technical Consulting",
    domain: "Artificial Intelligence",
    category: "AI Strategy & Feasibility",
    badge: "Core AI",
    shortDesc: "Strategic guidance, feasibility analysis, architecture blueprints, and technology selection for adopting AI practically.",
    longDesc: "Navigating the artificial intelligence landscape requires grounded technical analysis rather than hype. We assess your organizational workflows, evaluate data readiness, identify high-ROI use cases, and architect custom AI roadmaps tailored to your technical constraints and budget.",
    covers: [
      "AI Strategy & Readiness Assessment",
      "AI Feasibility & Technical Risk Evaluation",
      "Use-Case Identification & ROI Modeling",
      "AI System Architecture & Workflow Design",
      "Model & Vendor Selection (Open Source vs. Commercial)",
      "Technical Problem Decomposition & Prototyping"
    ],
    problemsSolved: [
      "Uncertainty about where AI adds measurable value",
      "High costs and risks of blind AI experimentation",
      "Lack of architectural clarity for integrating AI into legacy software",
      "Difficulty choosing between proprietary APIs and open-source local LLMs"
    ],
    deliverables: [
      "Comprehensive AI Strategy & Architecture Blueprint",
      "Technical Feasibility & Data Readiness Report",
      "Technology Selection Matrix & Cost Estimations",
      "Prototype Specification & Implementation Roadmap"
    ],
    technologies: ["PyTorch", "Hugging Face", "LangChain", "OpenAI APIs", "Anthropic", "Ollama", "Python"],
    relatedServices: ["agentic-ai-systems", "rag-knowledge-systems", "local-open-source-ai"],
    faq: [
      {
        question: "How do we know if our company is ready for AI adoption?",
        answer: "We begin with a structured feasibility analysis covering your data quality, current software workflows, security guidelines, and business goals to determine realistic, high-impact starting points."
      }
    ]
  },
  {
    id: "agentic-ai-systems",
    name: "Agentic AI & Multi-Agent Workflows",
    domain: "Artificial Intelligence",
    category: "Agentic AI",
    badge: "Advanced",
    shortDesc: "Autonomous AI agents equipped with tool calling, memory systems, planning, and multi-agent coordination.",
    longDesc: "Moving beyond basic text completion, agentic AI systems autonomously decompose complex objectives into sequential tasks, call external APIs, query internal databases, execute tools, maintain short- and long-term memory, and self-correct through human-in-the-loop oversight.",
    covers: [
      "Autonomous Agent Architecture & Planning Systems",
      "Multi-Agent Collaboration & Orchestration (LangGraph / CrewAI)",
      "Tool Calling & External Function Execution",
      "Agent Memory Architecture (Ephemeral, Working & Long-Term)",
      "Agent Guardrails, Safety & Human-in-the-Loop Reviews",
      "MCP (Model Context Protocol) Integration & Custom Tools"
    ],
    problemsSolved: [
      "Complex multi-step workflows that simple prompt chatbots cannot handle",
      "Manual cross-application data collation and repetitive reasoning",
      "Need for autonomous research, code checking, or document validation agents"
    ],
    deliverables: [
      "Autonomous Multi-Agent Application with tool execution",
      "Orchestration Graph & Decision-Making State Machine",
      "Human-in-the-Loop Approval UI & Monitoring Logs",
      "Full Source Code, Test Suite & Deployment Config"
    ],
    technologies: ["LangGraph", "LangChain", "Python", "FastAPI", "TypeScript", "Ollama", "Anthropic API", "OpenAI API"],
    relatedServices: ["rag-knowledge-systems", "ai-automation-workflows", "local-open-source-ai"],
    faq: [
      {
        question: "What is the difference between a standard chatbot and an AI Agent?",
        answer: "A standard chatbot simply generates text responses based on static prompts. An AI Agent has agency: it plans steps, selects and executes tools (like database queries, web scraping, or calculations), reads results, remembers state, and iterates until the user's objective is completed."
      }
    ]
  },
  {
    id: "rag-knowledge-systems",
    name: "Retrieval-Augmented Generation (RAG) & Knowledge Systems",
    domain: "Artificial Intelligence",
    category: "RAG & Knowledge Systems",
    badge: "Popular",
    shortDesc: "Private, accurate AI knowledge engines connecting LLMs to your documents, databases, and enterprise data.",
    longDesc: "RAG connects modern language models to your proprietary documents, PDFs, databases, and operational data. We build advanced RAG architectures with hybrid search (dense semantic vectors + sparse BM25), re-ranking, document chunking, contextual compression, and strict citation links to prevent hallucinations.",
    covers: [
      "Advanced RAG Pipeline Design (Hybrid Dense + Sparse Search)",
      "Vector Database Integration (Qdrant, Chroma, PGvector, Pinecone)",
      "Document Ingestion & Chunking (PDFs, Word, Markdown, Spreadsheets)",
      "Contextual Compression, Re-ranking & Filtering",
      "Agentic RAG & Multi-Hop Query Routing",
      "Source Citation & Hallucination Mitigation"
    ],
    problemsSolved: [
      "AI models hallucinating or lacking knowledge of internal company data",
      "Employees wasting hours searching thousands of internal manuals and policies",
      "Need for strict document citation and provenance in generated answers"
    ],
    deliverables: [
      "End-to-End RAG Knowledge System with search interface",
      "Document Ingestion Pipeline with automated chunking and embeddings",
      "Vector Database Setup & Optimized Indexing",
      "Citation-backed query API and documentation"
    ],
    technologies: ["Qdrant", "ChromaDB", "PGVector", "LlamaIndex", "LangChain", "FastAPI", "Python", "React"],
    relatedServices: ["agentic-ai-systems", "document-pdf-processing", "database-design-development"],
    faq: [
      {
        question: "Does RAG send all my private company files to external AI servers?",
        answer: "Not necessarily. We can implement RAG entirely locally using private open-source vector stores and local LLMs (like Ollama / vLLM), or via private VPC cloud endpoints where your data remains encrypted and isolated."
      }
    ]
  },
  {
    id: "local-open-source-ai",
    name: "Local & Open-Source AI Deployment",
    domain: "Artificial Intelligence",
    category: "Local & Private AI",
    badge: "Zero Cloud Cost",
    shortDesc: "Run powerful LLMs and AI models locally on your workstations, private servers, or on-premise hardware.",
    longDesc: "Gain 100% data sovereignty, zero API subscription costs, and offline capabilities by deploying quantized open-source models (such as Llama, Mistral, Qwen, DeepSeek, and Whisper) on your local hardware using Ollama, vLLM, or llama.cpp with CPU/GPU acceleration.",
    covers: [
      "Local LLM Architecture & Hardware Sizing (CPU vs. GPU)",
      "Ollama, vLLM, llama.cpp & Hugging Face Local Setups",
      "Quantization (GGUF, AWQ, EXL2) for Memory Optimization",
      "Private AI Workflows & Offline Knowledge Retrieval",
      "Local AI Tool Calling & Desktop Integration",
      "Hybrid Architectures (Local sensitive data + Cloud fallback)"
    ],
    problemsSolved: [
      "Strict data privacy constraints preventing cloud API usage",
      "Predictable budget without recurring per-token cloud billing",
      "Operating environments without persistent Internet connectivity"
    ],
    deliverables: [
      "Configured Local Model Runtime with API Endpoint",
      "Private Web or Desktop Chat/Tool UI",
      "Performance Tuning Benchmark for your specific hardware",
      "Local Automated Ingestion and Inference Scripts"
    ],
    technologies: ["Ollama", "vLLM", "llama.cpp", "Python", "PyTorch", "Docker", "GGUF Quantization"],
    relatedServices: ["ai-security-governance", "desktop-app-engineering", "rag-knowledge-systems"],
    faq: [
      {
        question: "Can powerful AI models run on standard consumer laptops or computers?",
        answer: "Yes! Modern 4-bit and 8-bit quantized models (such as 7B and 8B parameters) run smoothly on modern laptops with 16GB+ RAM, while specialized lightweight models can even run on basic CPU systems."
      }
    ]
  },
  {
    id: "machine-learning-predictive",
    name: "Machine Learning & Predictive Modeling",
    domain: "Artificial Intelligence",
    category: "Machine Learning",
    badge: "Data-Driven",
    shortDesc: "Supervised and unsupervised models for classification, regression, anomaly detection, and forecasting.",
    longDesc: "Transform raw historical tabular data into forward-looking intelligence. We design, train, evaluate, and deploy classical and modern machine learning pipelines to forecast demand, detect anomalies, classify customer behaviors, and automate complex pattern recognition.",
    covers: [
      "Supervised & Unsupervised Learning Architectures",
      "Classification, Regression & Time-Series Forecasting",
      "Anomaly Detection & Outlier Identification",
      "Feature Engineering, Data Cleaning & Preprocessing",
      "Model Evaluation, Validation & Hyperparameter Tuning",
      "Production ML Pipelines & REST API Model Serving"
    ],
    problemsSolved: [
      "Inability to predict inventory demands, customer churn, or equipment faults",
      "Over-reliance on manual guesswork instead of statistical modeling",
      "Large unstructured datasets sitting dormant without actionable insights"
    ],
    deliverables: [
      "Trained & Validated Machine Learning Model",
      "Feature Engineering & Data Preprocessing Pipeline",
      "Inference API & Dockerized Deployment Container",
      "Model Performance & Metrics Evaluation Report"
    ],
    technologies: ["Scikit-Learn", "XGBoost", "LightGBM", "Pandas", "NumPy", "FastAPI", "Python"],
    relatedServices: ["data-engineering-etl", "business-analytics-dashboards", "database-design-development"],
    faq: [
      {
        question: "What is required to train a custom predictive machine learning model?",
        answer: "We need historical data representative of the problem, well-defined target variables (labels), and domain context. We then perform exploratory data analysis and feature engineering to evaluate model feasibility."
      }
    ]
  },
  {
    id: "computer-vision-solutions",
    name: "Computer Vision & Visual Intelligence",
    domain: "Artificial Intelligence",
    category: "Computer Vision",
    badge: "Visual AI",
    shortDesc: "Image classification, object detection, document OCR, and automated visual inspection systems.",
    longDesc: "Empower software to see and understand visual data. We develop vision pipelines for object recognition, text extraction from scanned documents, defect detection, and automated image processing using modern CNNs, Vision Transformers, and OpenCV.",
    covers: [
      "Object Detection & Segmentation (YOLO, Mask R-CNN)",
      "High-Accuracy Optical Character Recognition (OCR) for Documents",
      "Image Classification & Visual Feature Extraction",
      "OpenCV Image Preprocessing, Filtering & Enhancement",
      "Visual Quality Inspection & Defect Detection",
      "Vision AI Integration with Web & Mobile Backends"
    ],
    problemsSolved: [
      "Manual data entry from scanned paper invoices, receipts, and forms",
      "Visual quality inspection bottlenecks in manufacturing or retail",
      "Need to categorize, search, or redact large image archives automatically"
    ],
    deliverables: [
      "Trained Vision Model or Fine-Tuned Detector",
      "Automated Image/Document Processing Pipeline",
      "REST Inference Endpoint with JSON coordinate output",
      "Interactive Testing UI and Performance Documentation"
    ],
    technologies: ["OpenCV", "PyTorch", "YOLO", "Tesseract", "PaddleOCR", "Python", "FastAPI"],
    relatedServices: ["document-pdf-processing", "deep-learning-architectures", "software-engineering-fullstack"],
    faq: [
      {
        question: "Can OCR accurately extract data from messy or non-standard documents?",
        answer: "Yes. By pairing modern OCR engines with preprocessing filters and LLM-based post-extraction parsing, we can accurately normalize unstructured documents into structured JSON."
      }
    ]
  },
  {
    id: "deep-learning-architectures",
    name: "Deep Learning & Neural Architectures",
    domain: "Artificial Intelligence",
    category: "Deep Learning",
    badge: "Deep AI",
    shortDesc: "Custom neural network design, CNNs, Transformers, and fine-tuning tailored to complex data patterns.",
    longDesc: "When traditional algorithms plateau, deep neural networks discover subtle, non-linear representations in complex datasets. We design and optimize deep learning architectures, handle gradient management, and benchmark inference latency.",
    covers: [
      "Neural Network Design & Prototyping (CNN, RNN, Transformers)",
      "Model Fine-Tuning & Parameter-Efficient Fine-Tuning (PEFT / LoRA)",
      "Inference Acceleration (ONNX Runtime, TensorRT, TorchScript)",
      "Custom Loss Functions & Optimization Strategies",
      "Dataset Augmentation & Synthetic Data Generation",
      "Multi-GPU & Distributed Training Setups"
    ],
    problemsSolved: [
      "Complex unstructured data (audio, image, sequence) defying linear models",
      "Inference latency too slow for production deployment",
      "Adapting foundation models to specialized domain vocabularies"
    ],
    deliverables: [
      "Optimized Neural Network Weights & Architecture Code",
      "Training Pipeline Scripts with checkpointing and loss logging",
      "ONNX / Accelerated Runtime Export Package",
      "Model Benchmarking & Validation Report"
    ],
    technologies: ["PyTorch", "TensorFlow", "Hugging Face", "ONNX", "Python", "CUDA"],
    relatedServices: ["nlp-semantic-systems", "computer-vision-solutions", "ai-evaluation-safety"],
    faq: [
      {
        question: "When should a project use deep learning versus classical machine learning?",
        answer: "Classical ML is ideal for structured tabular datasets with fewer features. Deep learning shines on large-scale unstructured data such as text, images, audio, and complex sequential patterns."
      }
    ]
  },
  {
    id: "nlp-semantic-systems",
    name: "Natural Language Processing & Semantic Search",
    domain: "Artificial Intelligence",
    category: "NLP",
    badge: "Language AI",
    shortDesc: "Entity extraction, sentiment analysis, text classification, and embedding-driven semantic search.",
    longDesc: "Extract semantic understanding from human language. We build NLP pipelines that classify incoming messages, extract named entities, compute similarity embeddings, detect sentiment, and enable search engines that understand query intent rather than mere keywords.",
    covers: [
      "Semantic Search & Dense Vector Embeddings",
      "Named Entity Recognition (NER) & Information Extraction",
      "Intent Detection & Sentiment Classification",
      "Automated Summarization & Text Normalization",
      "Multilingual Text Processing Pipelines",
      "Custom Tokenization & Domain Vocabularies"
    ],
    problemsSolved: [
      "Keyword search returning irrelevant results or missing synonyms",
      "Unsorted customer emails, tickets, or feedback needing instant triage",
      "Extracting key entities (names, dates, amounts, SKUs) from free text"
    ],
    deliverables: [
      "Production NLP Pipeline & Embedding Service",
      "Entity Extraction & Classification API",
      "Interactive Semantic Search Demo",
      "Comprehensive Integration Documentation"
    ],
    technologies: ["spaCy", "Transformers", "Sentence-Transformers", "FastAPI", "Python", "Qdrant"],
    relatedServices: ["rag-knowledge-systems", "agentic-ai-systems", "ai-automation-workflows"],
    faq: [
      {
        question: "How does semantic search differ from traditional SQL LIKE queries?",
        answer: "Traditional queries match exact character strings. Semantic search maps text into mathematical concept space, so searching for 'billing issue' instantly matches documents mentioning 'invoice discrepancy' or 'payment failure'."
      }
    ]
  },
  {
    id: "ai-evaluation-safety",
    name: "AI Evaluation, Quality & Safety Guardrails",
    domain: "Artificial Intelligence",
    category: "AI Governance & Safety",
    badge: "Reliability",
    shortDesc: "Rigorous benchmarking, hallucination testing, prompt evaluation, and guardrail enforcement.",
    longDesc: "Production AI systems require predictable behavior and safety boundaries. We implement automated evaluation suites (evals), hallucination detection, prompt regression tests, and runtime guardrails (NeMo Guardrails, regex filters, toxic output interceptors) to ensure reliable responses.",
    covers: [
      "Automated LLM Evaluation Frameworks (Ragas, DeepEval)",
      "Hallucination Detection & Citation Verification",
      "Runtime Guardrails & Input/Output Sanitization",
      "Prompt Regression Testing & Benchmark Suites",
      "System Prompt Hardening & Jailbreak Mitigation",
      "Human-in-the-Loop Review Interfaces"
    ],
    problemsSolved: [
      "AI generating inaccurate or embarrassing hallucinations",
      "System prompt leaking or prompt injection exploits",
      "Lack of metrics to track whether prompt changes improve or degrade quality"
    ],
    deliverables: [
      "Automated Evaluation Suite with Pass/Fail Benchmarks",
      "Runtime Guardrail Middleware & Sanitization Filters",
      "Quality & Accuracy Audit Report",
      "Regression Testing Dashboard"
    ],
    technologies: ["DeepEval", "Ragas", "NeMo Guardrails", "Python", "FastAPI", "Pydantic"],
    relatedServices: ["ai-security-governance", "agentic-ai-systems", "qa-software-testing"],
    faq: [
      {
        question: "How can we measure whether an AI model's answers are accurate?",
        answer: "We implement quantitative evals measuring faithfulness (grounding against reference docs), answer relevance, context recall, and semantic similarity against gold-standard test datasets."
      }
    ]
  },
  {
    id: "ai-security-governance",
    name: "AI Security, Privacy & Responsible Governance",
    domain: "Artificial Intelligence",
    category: "AI Security",
    badge: "Enterprise Trust",
    shortDesc: "Data handling audits, access control design, privacy-preserving AI, and responsible use policies.",
    longDesc: "Protect your proprietary intellectual property and user privacy. We review data flows between client applications and AI models, establish zero-data-retention agreements where applicable, configure private network boundaries, and draft responsible AI governance guidelines.",
    covers: [
      "AI Data Flow & Privacy Assessment",
      "Zero-Data-Retention & API Security Architecture",
      "Role-Based Access Controls (RBAC) for AI Assistants",
      "PII Scrubbing & Anonymization Pipelines",
      "Model Transparency & Explainability Documentation",
      "Responsible AI Operating Procedures"
    ],
    problemsSolved: [
      "Confidential data inadvertently leaking into public model training",
      "Unauthorized personnel accessing sensitive enterprise knowledge bases",
      "Lack of audit logs tracking what AI tools are accessed and why"
    ],
    deliverables: [
      "AI Security & Privacy Architecture Review",
      "PII Sanitization & Redaction Pre-processor",
      "Access Control & Audit Logging Blueprint",
      "Responsible AI Governance Guidelines"
    ],
    technologies: ["Presidio (Microsoft)", "Cryptography", "Python", "OAuth2", "FastAPI"],
    relatedServices: ["cybersecurity-appsec-review", "local-open-source-ai", "ai-evaluation-safety"],
    faq: [
      {
        question: "Can we use AI without our private prompts being used to train third-party models?",
        answer: "Yes. Enterprise API agreements (such as OpenAI Enterprise or Azure OpenAI) explicitly exclude customer data from model training, and local open-source deployments guarantee 100% on-premise containment."
      }
    ]
  },

  // --- 9. SOFTWARE ENGINEERING ---
  {
    id: "software-engineering-fullstack",
    name: "Full-Stack Web & Platform Engineering",
    domain: "Software Engineering",
    category: "Full Stack",
    badge: "Core Engineering",
    shortDesc: "End-to-end web applications with modern frontend interfaces, scalable backends, and robust databases.",
    longDesc: "We build modern, maintainable full-stack software from architectural foundation to user interface. From real-time dashboards and customer portals to complex SaaS architectures, we combine clean component-driven frontends with resilient APIs, type safety, and optimized databases.",
    covers: [
      "End-to-End Application Architecture & Implementation",
      "React, TypeScript, Next.js, and Modern UI Frameworks",
      "Node.js, Express, Python FastAPI & Django Backends",
      "PostgreSQL, MySQL, SQLite & MongoDB Persistence",
      "Authentication, Session Management & Role-Based Access",
      "State Management, Clean Code & Automated Unit Testing"
    ],
    problemsSolved: [
      "Disjointed architectures where frontend and backend are poorly coordinated",
      "Sluggish web interfaces suffering from bloated codebases",
      "Technical debt from messy prototypes needing production refactoring"
    ],
    deliverables: [
      "Complete Full-Stack Application Repository",
      "Configured Database Schemas & Migrations",
      "REST / GraphQL API Endpoints with OpenAPI Docs",
      "Production Build Configuration & Deployment Playbook"
    ],
    technologies: ["React", "TypeScript", "Node.js", "FastAPI", "PostgreSQL", "Tailwind CSS", "Vite", "Next.js"],
    relatedServices: ["backend-api-engineering", "frontend-ui-engineering", "saas-product-engineering"],
    faq: [
      {
        question: "Do you deliver complete source code and full ownership?",
        answer: "Yes. Every project deliverable includes full clean source code, version history, documentation, and 100% intellectual property ownership transferred to you upon completion."
      }
    ]
  },
  {
    id: "saas-product-engineering",
    name: "SaaS Product & MVP Engineering",
    domain: "Software Engineering",
    category: "SaaS & MVP",
    badge: "Product Focus",
    shortDesc: "Architecting scalable Software-as-a-Service platforms, multi-tenancy, billing, and rapid MVPs.",
    longDesc: "Turn a software idea into a functional, market-ready SaaS application. We engineer multi-tenant or single-tenant SaaS foundations with user authentication, team workspaces, subscription billing integration, admin telemetry, and scalable cloud deployment.",
    covers: [
      "Multi-Tenant & Isolated Database Architecture",
      "User Authentication, Magic Links & Team Workspaces",
      "Subscription Billing Integration (Stripe, LemonSqueezy)",
      "Admin Analytics, Usage Tracking & Superadmin Dashboards",
      "Feature Flagging & Self-Serve Onboarding Flows",
      "Rapid MVP Scaffolding for Early Market Validation"
    ],
    problemsSolved: [
      "Entrepreneurs struggling to turn product concepts into functional software",
      "Complex billing and multi-tenant isolation bugs",
      "Slow development cycles causing missed market opportunities"
    ],
    deliverables: [
      "Production-Ready SaaS Platform Codebase",
      "Integrated Payment & Subscription Webhook Handlers",
      "Superadmin & Tenant Management Dashboards",
      "Comprehensive Architecture & API Documentation"
    ],
    technologies: ["React", "Node.js", "TypeScript", "PostgreSQL", "Stripe API", "FastAPI", "Docker"],
    relatedServices: ["software-engineering-fullstack", "backend-api-engineering", "devops-cloud-deployment"],
    faq: [
      {
        question: "How quickly can a functioning MVP be built?",
        answer: "Depending on scope, a focused Minimum Viable Product can typically be engineered in 2 to 4 weeks using modular architectures and verified foundations."
      }
    ]
  },
  {
    id: "backend-api-engineering",
    name: "Backend Engineering & API Architecture",
    domain: "Software Engineering",
    category: "Backend & APIs",
    badge: "High Performance",
    shortDesc: "Robust server-side logic, high-throughput REST/GraphQL APIs, microservices, and background jobs.",
    longDesc: "The core engine of any reliable system lies in its backend. We design and build high-performance APIs, asynchronous job queues, database connection pooling, webhook consumers, and enterprise business logic designed for resilience under heavy loads.",
    covers: [
      "High-Performance REST & GraphQL API Design",
      "Microservices & Modular Monolithic Architectures",
      "Asynchronous Background Queues (Celery, BullMQ, Redis)",
      "Database Schema Design, Indexing & Query Optimization",
      "Authentication, JWT, OAuth2 & API Key Security",
      "OpenAPI / Swagger Auto-Generated Interactive Documentation"
    ],
    problemsSolved: [
      "APIs experiencing high latency and database bottlenecks",
      "Unreliable background job processing and lost webhook events",
      "Poorly documented endpoints causing frontend developer friction"
    ],
    deliverables: [
      "High-Throughput Backend Service Repository",
      "Interactive Swagger/OpenAPI Documentation",
      "Automated Migration Scripts & Database Seeds",
      "Load-tested endpoints with error logging middleware"
    ],
    technologies: ["Node.js", "FastAPI", "Python", "Go", "Express", "Redis", "PostgreSQL", "Docker"],
    relatedServices: ["software-engineering-fullstack", "database-design-development", "api-connectivity-integration"],
    faq: [
      {
        question: "Can you build backends in Python or Node.js depending on our preference?",
        answer: "Absolutely. We routinely develop backends in TypeScript/Node.js for high I/O concurrency or Python (FastAPI/Django) for compute-heavy and AI-integrated workflows."
      }
    ]
  },
  {
    id: "frontend-ui-engineering",
    name: "Frontend Engineering & Design Systems",
    domain: "Software Engineering",
    category: "Frontend & UI",
    badge: "Pixel Perfect",
    shortDesc: "Responsive, ultra-fast user interfaces, design system components, and accessible web experiences.",
    longDesc: "Craft user interfaces that blend high aesthetics with responsive performance. We translate Figma designs and product requirements into clean, componentized React/TypeScript code featuring smooth transitions, accessible markup, and zero layout shift.",
    covers: [
      "Modern React, TypeScript & Vite/Next.js UI Development",
      "Reusable Component Libraries & Design Systems",
      "Pixel-Perfect Figma-to-Code Implementation",
      "Web Accessibility (WCAG 2.2 AA Compliance)",
      "State Management (Zustand, Redux, Context API)",
      "Core Web Vitals & Frontend Performance Optimization"
    ],
    problemsSolved: [
      "Clunky, sluggish frontends with inconsistent visual hierarchy",
      "UI components that break on mobile screens and tablets",
      "Accessibility failures preventing users with assistive tech from interacting"
    ],
    deliverables: [
      "Modular, Reusable Component Library",
      "Responsive, Mobile-First Application UI",
      "Accessibility & Cross-Browser Audit Report",
      "Interactive Storybook / Component Documentation"
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vite", "Lucide Icons", "Next.js"],
    relatedServices: ["software-engineering-fullstack", "web-design-digital-experience", "qa-software-testing"],
    faq: [
      {
        question: "Do your web interfaces work seamlessly on mobile and tablet devices?",
        answer: "Yes. Every interface is built mobile-first and tested rigorously across iOS Safari, Android Chrome, tablets, and varied desktop viewport sizes."
      }
    ]
  },
  {
    id: "desktop-app-engineering",
    name: "Desktop Application Engineering",
    domain: "Software Engineering",
    category: "Desktop & Local Software",
    badge: "Cross-Platform",
    shortDesc: "High-performance desktop software for Windows, macOS, and Linux using Electron or native frameworks.",
    longDesc: "When browser tabs are not enough, desktop applications provide direct hardware access, offline persistence, deep operating system integration, background tray operations, and local AI computation without cloud latency.",
    covers: [
      "Cross-Platform Desktop Apps (Electron, Tauri, PyQt)",
      "Windows Desktop Utilities & System Integrations",
      "Local Database Storage & Offline File Operations",
      "Background Tray Services & System Notifications",
      "Local AI & Hardware-Accelerated Desktop Workflows",
      "Executable Packaging, Installers & Auto-Update Config"
    ],
    problemsSolved: [
      "Web applications limited by browser sandbox constraints",
      "Requirement for local file processing without uploading to cloud servers",
      "Need for background tray utilities monitoring local directories"
    ],
    deliverables: [
      "Desktop Application Source Code & Build Scripts",
      "Compiled Installers (.exe for Windows, .dmg, AppImage)",
      "Auto-Update Pipeline Configuration",
      "Offline Database & Configuration Management System"
    ],
    technologies: ["Electron", "TypeScript", "Node.js", "Python", "PyQt", "SQLite", "Tailwind CSS"],
    relatedServices: ["local-open-source-ai", "automation-rpa-desktop", "software-engineering-fullstack"],
    faq: [
      {
        question: "Can desktop applications run completely offline without an internet connection?",
        answer: "Yes. We can bundle local databases (SQLite) and local AI runtimes so the application functions seamlessly 100% offline."
      }
    ]
  },
  {
    id: "legacy-software-modernization",
    name: "Legacy Software Modernization & Refactoring",
    domain: "Software Engineering",
    category: "Modernization",
    badge: "Refactoring",
    shortDesc: "Upgrade legacy codebases, refactor spaghetti code, migrate frameworks, and integrate modern APIs.",
    longDesc: "Older systems carry immense operational value, but accumulating technical debt makes them fragile and hard to extend. We perform surgical refactoring, modernize outdated dependencies, migrate monolithic databases, and wrap legacy systems in clean REST APIs without disrupting daily business operations.",
    covers: [
      "Legacy Code Audit & Technical Debt Assessment",
      "Incremental Refactoring & Strangler Fig Migration",
      "Monolith to Modular Monolith / Microservices Migration",
      "Legacy Database Migration (Access/Old SQL to PostgreSQL)",
      "Modern API Facade wrapping older systems",
      "AI & Cloud Integration for older software foundations"
    ],
    problemsSolved: [
      "Fragile legacy applications that crash when modifications are made",
      "Dependencies so outdated that security patches cannot be applied",
      "Inability to connect modern web frontends to older backend databases"
    ],
    deliverables: [
      "Refactored & Modernized Source Code Repository",
      "Comprehensive Automated Regression Test Suite",
      "Legacy-to-Modern Data Migration Scripts",
      "Modernized API Facade and Technical Documentation"
    ],
    technologies: ["TypeScript", "Python", "PostgreSQL", "Docker", "Node.js", "Git"],
    relatedServices: ["software-engineering-fullstack", "backend-api-engineering", "qa-software-testing"],
    faq: [
      {
        question: "Can a legacy system be upgraded without stopping current operations?",
        answer: "Yes. We use incremental migration patterns (like the Strangler Fig pattern) that replace modules piece by piece while keeping the core system running smoothly."
      }
    ]
  },

  // --- 10. IT & INFRASTRUCTURE ---
  {
    id: "it-infrastructure-consulting",
    name: "IT Systems Consulting & Infrastructure",
    domain: "IT & Infrastructure",
    category: "IT Consulting",
    badge: "Reliable IT",
    shortDesc: "Infrastructure planning, OS configuration, networking guidance, and technical problem solving.",
    longDesc: "Solid digital operations depend on dependable infrastructure. We provide hands-on IT technical guidance, environment configuration for Windows and Linux servers, DNS and domain orchestration, network connectivity troubleshooting, and hardware-software compatibility evaluations.",
    covers: [
      "Development & Production Environment Configuration",
      "Linux (Ubuntu/Debian) Server Setup & Hardening",
      "Windows Server & Workstation Technical Troubleshooting",
      "DNS Configuration, SSL/TLS Certificates & Domain Routing",
      "Network Connectivity, Firewall & Reverse Proxy Setup (Nginx/Caddy)",
      "Technical Problem Decomposition & Systems Diagnostics"
    ],
    problemsSolved: [
      "Applications failing due to environment misconfigurations",
      "DNS propagation errors and SSL certificate renewal failures",
      "Server crashes caused by unmonitored resource exhaustion"
    ],
    deliverables: [
      "Environment Configuration Scripts & Infrastructure Blueprints",
      "SSL, Reverse Proxy & DNS Setup Documentation",
      "Troubleshooting & Incident Analysis Reports",
      "Step-by-Step Server Administration Guide"
    ],
    technologies: ["Linux", "Windows", "Nginx", "Caddy", "Bash", "PowerShell", "SSH", "Cloudflare DNS"],
    relatedServices: ["devops-cloud-deployment", "cybersecurity-appsec-review", "qa-software-testing"],
    faq: [
      {
        question: "Do you configure both Linux and Windows operating environments?",
        answer: "Yes. We configure and troubleshoot both Linux production servers and Windows development or workstation environments."
      }
    ]
  },

  // --- 11. DEVOPS & DEPLOYMENT ---
  {
    id: "devops-cloud-deployment",
    name: "DevOps, CI/CD & Cloud Deployment",
    domain: "DevOps & Cloud",
    category: "DevOps & Cloud",
    badge: "Cloud Ready",
    shortDesc: "Automated CI/CD pipelines, Docker containerization, cloud hosting, and zero-downtime deployment.",
    longDesc: "Eliminate manual deployment friction. We design robust CI/CD pipelines with GitHub Actions, containerize applications with Docker, configure zero-downtime cloud hosting (AWS, GCP, Render, Vercel, VPS), and implement health monitoring to ensure high uptime.",
    covers: [
      "CI/CD Pipeline Design (GitHub Actions, GitLab CI)",
      "Docker & Docker Compose Containerization",
      "Cloud Deployment (AWS, GCP, DigitalOcean, Hetzner, Vercel)",
      "Zero-Downtime Deployment & Rolling Release Strategies",
      "Environment Variable Management & Secrets Protection",
      "Application Logging, Health Checks & Uptime Monitoring"
    ],
    problemsSolved: [
      "Manual, error-prone deployment procedures causing production downtime",
      "'It works on my machine' bugs solved by containerization",
      "Lack of automated testing before code is pushed live"
    ],
    deliverables: [
      "Automated CI/CD Workflow Files (.github/workflows)",
      "Optimized Multi-Stage Dockerfile & Docker Compose Config",
      "Configured Cloud Server / PaaS Hosting Environment",
      "Deployment Runbook & Secret Management Guide"
    ],
    technologies: ["Docker", "GitHub Actions", "AWS", "Google Cloud", "Vercel", "Linux", "Nginx"],
    relatedServices: ["software-engineering-fullstack", "it-infrastructure-consulting", "backend-api-engineering"],
    faq: [
      {
        question: "Can you deploy applications to our existing cloud account?",
        answer: "Yes. We can configure deployments directly within your AWS, GCP, Azure, DigitalOcean, or Vercel accounts using secure service roles without accessing your personal credentials."
      }
    ]
  },

  // --- 12. DATA & DATABASE ---
  {
    id: "database-design-development",
    name: "Database Architecture, Design & Optimization",
    domain: "Data & Database",
    category: "Database Engineering",
    badge: "Data Core",
    shortDesc: "Relational schema design, PostgreSQL, MySQL, MongoDB, indexing, query optimization, and migrations.",
    longDesc: "A poorly modeled database becomes a bottleneck as your business grows. We design normalized relational and flexible NoSQL schemas, write clean migration scripts, configure connection pooling, and tune slow SQL queries to handle growing traffic smoothly.",
    covers: [
      "Relational Schema Design & Normalization (PostgreSQL, MySQL)",
      "NoSQL Data Modeling (MongoDB, Redis Key-Value Design)",
      "Database Migrations & Data Seeding Scripts",
      "Query Profiling, Indexing Strategies & Performance Tuning",
      "Connection Pooling & Transaction Isolation Management",
      "Automated Database Backup & Restore Procedures"
    ],
    problemsSolved: [
      "Slow database queries causing high application latency",
      "Data anomalies, duplication, and missing foreign key constraints",
      "Inability to migrate data smoothly when shipping new software features"
    ],
    deliverables: [
      "Entity Relationship Diagrams (ERD) & Schema Definitions",
      "Automated Database Migration & Seed Scripts",
      "Indexed & Optimized SQL Query Functions",
      "Database Backup & Disaster Recovery Guide"
    ],
    technologies: ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "Redis", "Prisma", "SQLAlchemy"],
    relatedServices: ["data-engineering-etl", "software-engineering-fullstack", "backend-api-engineering"],
    faq: [
      {
        question: "Can you optimize slow SQL queries in our existing database?",
        answer: "Yes. We inspect query execution plans (EXPLAIN ANALYZE), identify missing indexes or full table scans, and refactor queries for optimal execution speed."
      }
    ]
  },
  {
    id: "data-engineering-etl",
    name: "Data Engineering, ETL & Analytics Dashboards",
    domain: "Data & Database",
    category: "Data Engineering",
    badge: "ETL & Analytics",
    shortDesc: "Automated data ingestion pipelines, ETL/ELT transformations, and executive business dashboards.",
    longDesc: "Connect disparate data silos into unified analytical clarity. We build automated data pipelines that extract data from APIs, databases, and spreadsheets, clean and normalize records, and feed interactive business dashboards for real-time decision making.",
    covers: [
      "Automated ETL / ELT Pipeline Development (Python, SQL)",
      "Data Ingestion from APIs, Webhooks, CSVs & Databases",
      "Data Cleaning, Validation & Type Casting",
      "Interactive Business Intelligence Dashboards (Power BI, Streamlit, Web UI)",
      "Automated Scheduled Reporting to Email or Slack",
      "Data Quality Auditing & Anomaly Detection"
    ],
    problemsSolved: [
      "Manual copying and pasting between spreadsheets and software tools",
      "Inconsistent data formats causing analytical discrepancies",
      "Lack of centralized KPI visibility for business leaders"
    ],
    deliverables: [
      "Automated ETL Pipeline Scripts with error notifications",
      "Consolidated Analytical Database or Data Mart",
      "Interactive KPI Dashboard with visual filtering",
      "Data Dictionary & Pipeline Maintenance Guide"
    ],
    technologies: ["Python", "Pandas", "PostgreSQL", "Power BI", "Streamlit", "SQL", "Apache Airflow prototypes"],
    relatedServices: ["database-design-development", "microsoft-excel-powerbi-solutions", "business-automation-workflows"],
    faq: [
      {
        question: "Can you automate daily data pulls from third-party tools into our database?",
        answer: "Yes. We write automated scripts that run on schedules (cron / cloud functions), authenticate with APIs, handle rate limits, and cleanly update your database."
      }
    ]
  },

  // --- 13. CYBERSECURITY ---
  {
    id: "cybersecurity-appsec-review",
    name: "Application Security & Vulnerability Assessment",
    domain: "Cybersecurity",
    category: "Application Security",
    badge: "Authorized Scope",
    shortDesc: "Authorized security reviews, secure code architecture, API protection, and OWASP mitigation.",
    longDesc: "Security should never be an afterthought. Within authorized, legitimate scope, we review web and API architectures, audit third-party dependencies for known CVEs, evaluate authentication/authorization logic, and harden systems against OWASP Top 10 vulnerabilities.",
    covers: [
      "Authorized Web Application Security Review",
      "API Security Review (Token Validation, Rate Limiting, CORS)",
      "OWASP Top 10 Mitigation (SQLi, XSS, CSRF, IDOR)",
      "Dependency Vulnerability Audits (CVE Scanning)",
      "Secure Secret & Environment Variable Management",
      "Security Improvement Prioritization & Hardening Guidelines"
    ],
    problemsSolved: [
      "Unprotected API endpoints exposed to the public Internet",
      "Outdated packages containing known security vulnerabilities",
      "Weak authentication flows susceptible to unauthorized access"
    ],
    deliverables: [
      "Application Security Assessment Report",
      "Prioritized Vulnerability Remediation Checklist",
      "Secure Code Hardening Patches",
      "API Security Best Practices Documentation"
    ],
    technologies: ["OWASP ZAP", "Snyk", "Semgrep", "OAuth2", "JWT", "HTTPS/TLS", "Python"],
    relatedServices: ["backend-api-engineering", "devops-cloud-deployment", "it-infrastructure-consulting"],
    faq: [
      {
        question: "Do you perform unauthorized penetration testing or hacking?",
        answer: "No. We exclusively conduct authorized, defensive security reviews, code audits, and hardening for systems you own or have explicit written permission to test."
      }
    ]
  },

  // --- 14. QA & TESTING ---
  {
    id: "qa-software-testing",
    name: "QA, Automated Testing & In-Depth Debugging",
    domain: "QA & Testing",
    category: "Quality Assurance",
    badge: "Zero Regression",
    shortDesc: "Manual and automated testing, bug reproduction, root-cause diagnostics, and targeted bug fixing.",
    longDesc: "Ensure software reliability before users discover flaws. We provide structured manual functional testing, automated End-to-End and API test suites (Playwright, Jest, PyTest), detailed bug reproduction, root-cause error analysis, and swift targeted bug fixes.",
    covers: [
      "Manual Functional, Regression & Usability Testing",
      "Automated End-to-End (E2E) Browser Testing (Playwright / Cypress)",
      "Automated API Integration Testing (PyTest / Jest / Postman)",
      "In-Depth Error Reproduction & Root Cause Analysis",
      "Targeted Bug Fixing across Frontend, Backend & Database",
      "Cross-Browser, OS & Mobile Device Compatibility Testing"
    ],
    problemsSolved: [
      "Bugs slipping into production and damaging customer trust",
      "Difficult-to-reproduce errors causing intermittent crashes",
      "Fear of deploying updates because changes break older features"
    ],
    deliverables: [
      "Comprehensive Test Plan & Test Case Matrix",
      "Automated Test Suite Integrated into CI/CD",
      "Detailed Bug Reports with Reproduction Steps and Logs",
      "Verified Code Fixes & Regression Verification Sign-off"
    ],
    technologies: ["Playwright", "PyTest", "Jest", "Postman", "Git", "TypeScript", "Python"],
    relatedServices: ["software-engineering-fullstack", "frontend-ui-engineering", "backend-api-engineering"],
    faq: [
      {
        question: "Can you help identify and fix critical bugs in existing applications?",
        answer: "Yes. We analyze logs, isolate reproduction steps, inspect network and database transactions, and deploy clean targeted patches."
      }
    ]
  },

  // --- 16. AUTOMATION ---
  {
    id: "business-automation-workflows",
    name: "Intelligent Business & Process Automation",
    domain: "Automation",
    category: "Workflow Automation",
    badge: "High Efficiency",
    shortDesc: "Automate repetitive tasks, cross-application data flows, web actions, and document pipelines.",
    longDesc: "Eliminate manual, mundane digital chores. We design intelligent workflow automations using custom Python scripts, API integrations, and platforms like n8n or Make to automatically sync records, parse emails, generate reports, and bridge disparate software systems.",
    covers: [
      "End-to-End Business Process Automation",
      "Custom Python & Node.js Automation Scripts",
      "n8n / Zapier / Make Workflow Orchestration",
      "Automated Email & Webhook Event Processing",
      "Browser & Web Automation (Form submission & data sync)",
      "Repetitive Data Entry Elimination & Error Logging"
    ],
    problemsSolved: [
      "Hours lost every week manually copying data between tools",
      "Human data entry errors causing operational delays",
      "Inability to trigger instant automated responses when leads or events occur"
    ],
    deliverables: [
      "Automated Workflow Implementation (Self-hosted n8n or Python script)",
      "Error Alerting & Retry Mechanism Configuration",
      "Process Flowchart & Step-by-Step Operating Guide",
      "Full Source Code & Automated Scheduling Setup"
    ],
    technologies: ["Python", "n8n", "Node.js", "REST APIs", "Webhooks", "Docker", "Cron"],
    relatedServices: ["microsoft-excel-powerbi-solutions", "agentic-ai-systems", "api-connectivity-integration"],
    faq: [
      {
        question: "Can automations run on our private servers without monthly subscription fees?",
        answer: "Yes. By deploying self-hosted open-source automation platforms (such as n8n or custom Python scripts on your server), you avoid per-task cloud subscription fees."
      }
    ]
  },
  {
    id: "automation-rpa-desktop",
    name: "Robotic Process Automation (RPA) & Office Automation",
    domain: "Automation",
    category: "RPA & Office",
    badge: "Legacy Bridging",
    shortDesc: "Automate legacy desktop software, Excel spreadsheets, Word documents, and file systems.",
    longDesc: "When legacy software lacks modern APIs, Robotic Process Automation bridges the gap. We build desktop automations that interact with user interfaces, manipulate local files, extract tables, and automate complex Office document workflows without human intervention.",
    covers: [
      "Desktop UI Automation for Legacy Systems",
      "Automated Document Processing (Excel, Word, PDF)",
      "File Sorting, Renaming & Folder Watching Daemons",
      "Automated Batch Data Entry & Validation",
      "Cross-Application Clipboard & Data Bridging",
      "Scheduled Desktop Automation Task Execution"
    ],
    problemsSolved: [
      "Legacy software lacking modern APIs requiring tedious manual data entry",
      "Hundreds of files needing manual renaming, conversion, or collation",
      "Repetitive desktop clicks consuming valuable employee time"
    ],
    deliverables: [
      "Automated RPA Script / Desktop Bot Application",
      "Scheduled Background Runner Configuration",
      "Error Logging & Exception Screenshot Capturing System",
      "Operator Manual & Emergency Stop Controls"
    ],
    technologies: ["Python", "PyAutoGUI", "Selenium", "Power Automate Desktop", "PowerShell"],
    relatedServices: ["microsoft-excel-powerbi-solutions", "business-automation-workflows", "desktop-app-engineering"],
    faq: [
      {
        question: "Is RPA reliable for sensitive accounting or administrative operations?",
        answer: "Yes, when built with rigorous validation, error logging, and dry-run confirmation checks before executing final state changes."
      }
    ]
  },

  // --- 17. MICROSOFT & PRODUCTIVITY ---
  {
    id: "microsoft-excel-powerbi-solutions",
    name: "Advanced Excel, VBA Macros & Power BI Solutions",
    domain: "Microsoft & Productivity",
    category: "Microsoft Ecosystem",
    badge: "Productivity",
    shortDesc: "Custom Excel VBA macros, advanced formulas, Power Query, automated reporting, and Power BI dashboards.",
    longDesc: "Transform spreadsheets into powerful business management tools. We develop advanced Excel models with custom VBA automation, dynamic formula architectures (INDEX/MATCH, XLOOKUP, dynamic arrays), Power Query data transformations, and executive Power BI dashboards that turn raw numbers into actionable visual decisions.",
    covers: [
      "Custom Excel VBA Macro Development & Automation",
      "Advanced Formula Modeling (Dynamic Arrays, LAMBDA, XLOOKUP)",
      "Power Query ETL & Automated Multi-File Data Consolidation",
      "Interactive Excel Management Dashboards & KPI Trackers",
      "Power BI Semantic Data Modeling & Visual Reporting",
      "Excel Spreadsheet Repair, Speed Optimization & Bug Fixing",
      "Excel-to-Word & Excel-to-PowerPoint Automated Report Generation"
    ],
    problemsSolved: [
      "Spreadsheets running agonizingly slow due to formula bloat",
      "Hours spent manually merging dozens of weekly branch or department files",
      "Fragile broken formulas producing erroneous financial or operational figures"
    ],
    deliverables: [
      "Custom Macro-Enabled Workbook (.xlsm) or Add-in",
      "Automated One-Click Refresh Power Query Workflows",
      "Interactive Power BI Dashboard (.pbix) or Excel Visual Suite",
      "Comprehensive User Guide & Formula Documentation"
    ],
    technologies: ["Microsoft Excel", "VBA", "Power Query", "Power BI", "DAX", "Python (OpenPyXL/Pandas)"],
    relatedServices: ["business-automation-workflows", "data-engineering-etl", "microsoft-365-office-automation"],
    faq: [
      {
        question: "Can Excel macros automate exporting data into Word reports or PowerPoint slides?",
        answer: "Yes. Using Office COM automation and VBA, a single button in Excel can generate formatted Word executive summaries or update PowerPoint slide decks automatically."
      }
    ]
  },
  {
    id: "microsoft-365-office-automation",
    name: "Microsoft 365, Power Automate & Word/PowerPoint Systems",
    domain: "Microsoft & Productivity",
    category: "Office Productivity",
    badge: "Workplace Flow",
    shortDesc: "Automated Word templates, PowerPoint presentation generators, Power Automate flows, and SharePoint tools.",
    longDesc: "Maximize productivity across your entire Microsoft 365 environment. We engineer automated document generation templates in Word, dynamic pitch deck assemblers in PowerPoint, approval workflows in Power Automate, and organized collaboration structures in SharePoint and Teams.",
    covers: [
      "Word Document Automation & Professional Template Design",
      "PowerPoint Presentation Generation & Slide Deck Automation",
      "Microsoft Power Automate Multi-Step Approval Workflows",
      "SharePoint List & Document Library Automation",
      "Microsoft Teams Notifications & Bot Integrations",
      "AI-Powered Office Workflows (Automated summarization & formatting)"
    ],
    problemsSolved: [
      "Teams creating inconsistent, poorly formatted contracts and reports",
      "Approval requests getting lost in email chains",
      "Repetitive presentation creation from recurring monthly spreadsheets"
    ],
    deliverables: [
      "Automated Word/PowerPoint Template System",
      "Configured Power Automate Cloud Flows with testing logs",
      "SharePoint Automated Architecture Setup",
      "User Quick-Start Guide and Training Notes"
    ],
    technologies: ["Power Automate", "Microsoft Word", "Microsoft PowerPoint", "SharePoint", "VBA", "Office 365"],
    relatedServices: ["microsoft-excel-powerbi-solutions", "business-automation-workflows", "document-pdf-processing"],
    faq: [
      {
        question: "Can Power Automate send automated approval notifications to mobile phones via Teams?",
        answer: "Yes. Power Automate can send interactive adaptive cards to Microsoft Teams with 'Approve' and 'Reject' buttons that update your records instantly."
      }
    ]
  },

  // --- 18. WEB & UI/UX ---
  {
    id: "web-design-digital-experience",
    name: "Modern Web Design, UI/UX & E-Commerce Engineering",
    domain: "Web & UI/UX",
    category: "Web & Digital Experience",
    badge: "High Conversion",
    shortDesc: "Bespoke corporate websites, high-converting landing pages, e-commerce stores, and headless CMS platforms.",
    longDesc: "Your digital presence should reflect technological excellence. We craft bespoke websites and digital platforms featuring modern dark aesthetics, fluid micro-interactions, responsive mobile perfection, and optimized performance designed to convert visitors into inquiries.",
    covers: [
      "Custom Corporate & Startup Web Development",
      "High-Converting Landing Pages & Lead Generation Portals",
      "E-Commerce Solutions (Cart, Checkout & Payment Gateway Integration)",
      "Headless CMS Integration (Sanity, Strapi, Decoupled Content)",
      "UI/UX Wireframing, Interactive Prototypes & Design Systems",
      "Core Web Vitals Optimization (Sub-second loading & 100 SEO scores)"
    ],
    problemsSolved: [
      "Generic template websites that fail to establish professional credibility",
      "Slow loading speeds driving away mobile visitors",
      "Unclear user journeys leading to poor conversion rates"
    ],
    deliverables: [
      "Production-Ready Custom Website Codebase",
      "Responsive, Mobile-First Design System",
      "Integrated Inquiry / Contact System & Analytics",
      "SEO Audit & Core Web Vitals Optimization Verification"
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vite", "Next.js", "Figma", "Stripe"],
    relatedServices: ["software-engineering-fullstack", "frontend-ui-engineering", "api-connectivity-integration"],
    faq: [
      {
        question: "Will the website be fully editable so we can update content later?",
        answer: "Yes. We structure code with centralized configuration files or lightweight CMS backends so non-technical users can easily update text, services, and portfolio items."
      }
    ]
  },

  // --- 20. APIS & INTEGRATION ---
  {
    id: "api-connectivity-integration",
    name: "API Design, Systems Connectivity & Third-Party Integration",
    domain: "APIs & Integration",
    category: "Systems Integration",
    badge: "Interoperability",
    shortDesc: "Connect disparate platforms, payment gateways, WhatsApp Business APIs, CRMs, and webhooks seamlessly.",
    longDesc: "Silos destroy efficiency. We build seamless integrations bridging software platforms, CRM systems, payment providers (Stripe, PayPal), messaging networks (WhatsApp, SMS, Email), and internal microservices using standardized REST, GraphQL, and event-driven webhooks.",
    covers: [
      "Third-Party API Integration (Stripe, WhatsApp, Twilio, Google, SendGrid)",
      "Custom Webhook Handlers with Signature Verification & Retries",
      "REST & GraphQL Integration Middleware",
      "Cross-Platform Data Synchronization & Mapping",
      "Legacy to Modern Cloud Connectivity Bridges",
      "API Performance Monitoring, Rate Limiting & Error Logging"
    ],
    problemsSolved: [
      "Disparate software tools failing to communicate with each other",
      "Lost sales because payment webhooks fail silently",
      "Manual customer notifications instead of automated WhatsApp/email messages"
    ],
    deliverables: [
      "Integration Middleware Service Repository",
      "Secure Webhook Consumer with Verification & Idempotency",
      "API Mapping Matrix & Data Transformation Pipeline",
      "End-to-End Integration Test Suite & Logging Dashboard"
    ],
    technologies: ["Node.js", "Python", "FastAPI", "TypeScript", "REST APIs", "Webhooks", "Redis"],
    relatedServices: ["backend-api-engineering", "business-automation-workflows", "software-engineering-fullstack"],
    faq: [
      {
        question: "Can you connect our custom website to our internal CRM or ERP system?",
        answer: "Yes. Whether your CRM/ERP provides standard REST APIs, webhooks, or requires database-level integration, we create reliable, secure connectivity bridges."
      }
    ]
  },

  // --- 24. DOCUMENT & PDF SOLUTIONS ---
  {
    id: "document-pdf-processing",
    name: "Intelligent Document, PDF & OCR Automation",
    domain: "Emerging & Custom Tech",
    category: "Document AI",
    badge: "Smart Docs",
    shortDesc: "Automated PDF generation, tabular data extraction, OCR scanning, and document classification.",
    longDesc: "Transform static documents into dynamic digital data. We build processing engines that ingest thousands of PDFs, invoices, and scanned forms, extract tables and key-value fields with high precision using OCR and LLMs, and automatically output structured JSON or Excel records.",
    covers: [
      "Automated PDF Generation from Dynamic Web Data & Templates",
      "Table & Key-Value Extraction from Scanned Invoices & Forms",
      "High-Accuracy Optical Character Recognition (OCR) Pipelines",
      "Document Classification & Automated Routing Daemons",
      "Document Parsing (PDF, Word, Excel, Markdown, Text)",
      "Integration with RAG Knowledge Bases and Databases"
    ],
    problemsSolved: [
      "Manual data entry from vendor invoices and paper receipts",
      "Inability to search through massive archives of scanned PDF contracts",
      "Need to generate custom branded PDF certificates or invoices on demand"
    ],
    deliverables: [
      "Automated Document Extraction Service Repository",
      "Dynamic PDF Generation Engine with custom templates",
      "Clean JSON / CSV Output Pipeline with field validation",
      "Interactive Document Upload & Verification UI"
    ],
    technologies: ["Python", "PyMuPDF", "pdfplumber", "Tesseract", "PaddleOCR", "OpenAI / Claude API", "FastAPI"],
    relatedServices: ["rag-knowledge-systems", "computer-vision-solutions", "business-automation-workflows"],
    faq: [
      {
        question: "Can tabular data in multi-page scanned PDF invoices be accurately extracted into Excel?",
        answer: "Yes. We combine specialized table extraction algorithms with LLM parsing to reconstruct multi-page tables into pristine, ready-to-use Excel sheets."
      }
    ]
  },

  // --- 25 & 29. EMERGING & CUSTOM SOLUTIONS ---
  {
    id: "emerging-technologies-prototyping",
    name: "Emerging Technologies, IoT & Technical Research",
    domain: "Emerging & Custom Tech",
    category: "Emerging Tech",
    badge: "R&D Lab",
    shortDesc: "Feasibility research, Edge AI, IoT application prototypes, smart contracts, and proof-of-concept labs.",
    longDesc: "Stay ahead of technological shifts with disciplined experimentation. Within practical scope, we research emerging paradigms, prototype Edge AI on lightweight hardware, build IoT communication pipelines (MQTT/HTTP), and develop proof-of-concept software for novel technical challenges.",
    covers: [
      "Technical Feasibility Research & Literature Reviews",
      "Edge AI Prototyping (Raspberry Pi, Jetson, On-Device Inference)",
      "IoT Application Prototyping & Telemetry Protocols (MQTT / HTTP)",
      "Decentralized Application & Smart Contract Prototyping",
      "Proof of Concept (PoC) & Experimental Architecture Labs",
      "Technical Research Documentation & Evaluation Reports"
    ],
    problemsSolved: [
      "Need to validate cutting-edge technology before allocating significant capital",
      "Requirement for lightweight AI running on embedded or edge devices",
      "Complex technical questions requiring dedicated experimental research"
    ],
    deliverables: [
      "Functional Proof-of-Concept Prototype Codebase",
      "Technical Feasibility & Architecture Evaluation Report",
      "Hardware / Protocol Benchmark Results",
      "Production Roadmap & Next Steps Analysis"
    ],
    technologies: ["Python", "C++ prototypes", "MQTT", "Docker", "Raspberry Pi / Linux", "Web3 prototypes"],
    relatedServices: ["local-open-source-ai", "software-engineering-fullstack", "ai-consulting-strategy"],
    faq: [
      {
        question: "Are emerging technologies presented as production-ready or exploratory prototypes?",
        answer: "We clearly distinguish between production-ready software solutions and experimental research prototypes to maintain transparent, honest engineering standards."
      }
    ]
  },
  {
    id: "custom-technology-solutions",
    name: "Custom Technology Solutions & Bespoke Engineering",
    domain: "Emerging & Custom Tech",
    category: "Custom Engineering",
    badge: "Infinite Possibilities",
    shortDesc: "Have a unique technical challenge or software idea? We architect and build tailored solutions.",
    longDesc: "Technology does not fit into rigid boxes. If you have a specific workflow bottleneck, a novel software idea, an intricate integration requirement, or an unusual technical puzzle, we collaborate directly with you to engineer a custom, practical, and elegant solution.",
    covers: [
      "Bespoke Software Development Tailored to Exact Specs",
      "Custom AI Agents & Specialized Logic Systems",
      "Complex Multi-System Data Synchronizations",
      "Internal Business Productivity Tools & Administrative Utilities",
      "Algorithmic Problem Solving & Performance Troubleshooting",
      "End-to-End Technology Consulting & Agile Execution"
    ],
    problemsSolved: [
      "Off-the-shelf software failing to match your unique operational workflow",
      "Unconventional technical requirements rejected by rigid agencies",
      "Need for a multidisciplinary specialist who sees the whole picture"
    ],
    deliverables: [
      "Custom Engineered Software Solution",
      "Complete Source Code, Build Configurations & Tests",
      "Interactive Deployment or Installation Package",
      "Direct Founder Technical Support & Maintenance Plan"
    ],
    technologies: ["Tailored to project requirements across modern AI, Web, Desktop, and Cloud stacks"],
    relatedServices: ["software-engineering-fullstack", "agentic-ai-systems", "business-automation-workflows"],
    faq: [
      {
        question: "How do we get started with a custom project?",
        answer: "Simply submit an inquiry or message us on WhatsApp. We discuss your objectives, clarify technical constraints, and provide an honest feasibility breakdown and milestone proposal."
      }
    ]
  }
];
