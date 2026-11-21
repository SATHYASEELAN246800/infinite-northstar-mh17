export interface FaqItem {
  id: string;
  category: "General & Working Model" | "AI & Machine Learning" | "Software & Development" | "Automation & Productivity";
  question: string;
  answer: string;
}

export const FAQS_DATA: FaqItem[] = [
  // General & Working Model
  {
    id: "faq-what-is-infinite-northstar",
    category: "General & Working Model",
    question: "What is INFINITE NORTHSTAR MH17 and who leads it?",
    answer: "INFINITE NORTHSTAR MH17 is an independent, founder-led multidisciplinary technology solutions provider founded and directed by Sathiyaseelan. The firm provides tailored engineering across Artificial Intelligence, software development, intelligent automation, IT infrastructure, database systems, and digital productivity."
  },
  {
    id: "faq-types-of-projects",
    category: "General & Working Model",
    question: "What types of projects can be discussed with INFINITE NORTHSTAR MH17?",
    answer: "We welcome a wide range of technology requirements subject to feasibility, technical scope, and resources. This includes building custom software, automating business and spreadsheet workflows, integrating AI agents and RAG knowledge bases, modernizing legacy systems, diagnosing difficult bugs, and designing scalable database and API architectures."
  },
  {
    id: "faq-how-request-quote",
    category: "General & Working Model",
    question: "How can a project quotation or estimate be requested?",
    answer: "You can submit an inquiry through our interactive Contact Form on this website or click 'Discuss on WhatsApp' to initiate a direct conversation. Provide a brief overview of your requirements, preferred timeline, and goals. We respond with an honest feasibility review and milestone proposal."
  },
  {
    id: "faq-engagement-models",
    category: "General & Working Model",
    question: "What engagement models are available?",
    answer: "We offer flexible models tailored to your project scope: Fixed-Scope Milestones (ideal for clearly defined deliverables), Rapid Prototype & MVP Sprints (for early validation), Dedicated Automation Packages, Technical Consultation sessions, and Retainer Maintenance agreements."
  },

  // AI & Machine Learning
  {
    id: "faq-ai-services-offered",
    category: "AI & Machine Learning",
    question: "What AI services does INFINITE NORTHSTAR MH17 offer?",
    answer: "Our AI capabilities span the complete ecosystem: strategic AI consulting, custom AI application development, Machine Learning (predictive modeling, classification), Deep Learning neural networks, Generative AI & LLM integration, Agentic AI multi-agent workflows, Retrieval-Augmented Generation (RAG), local offline AI deployment (Ollama/vLLM), Computer Vision (OCR, image classification), NLP, and AI safety guardrails."
  },
  {
    id: "faq-ai-integrate-existing",
    category: "AI & Machine Learning",
    question: "Can AI be integrated into our existing software and databases?",
    answer: "Yes. We specialize in connecting AI capabilities to existing applications via secure REST APIs, webhooks, or database adapters. AI can read internal documents, assist user queries, trigger operational actions, or summarize records without requiring a complete rewrite of your core systems."
  },
  {
    id: "faq-what-is-agentic-ai",
    category: "AI & Machine Learning",
    question: "What is Agentic AI and how does it differ from a chatbot?",
    answer: "A standard chatbot simply responds to prompts with text. Agentic AI refers to autonomous systems that can plan multi-step strategies, call external APIs, query databases, execute code or calculations, retain state across tasks, and self-correct with human-in-the-loop oversight until an objective is accomplished."
  },
  {
    id: "faq-what-is-rag",
    category: "AI & Machine Learning",
    question: "What is Retrieval-Augmented Generation (RAG)?",
    answer: "RAG connects an AI language model to your private company knowledge base (such as PDFs, manuals, policies, or SQL databases). When a question is asked, relevant document snippets are retrieved and supplied as context to the model, ensuring accurate, hallucination-free answers backed by verifiable source citations."
  },
  {
    id: "faq-can-ai-run-locally",
    category: "AI & Machine Learning",
    question: "Can AI models run completely locally on our own computers?",
    answer: "Yes! Using quantized open-source models (such as Llama-3, Mistral, and Qwen) deployed through Ollama or vLLM, powerful AI can run 100% on-premise on your local workstations or private servers with zero cloud token subscription fees and complete data privacy."
  },
  {
    id: "faq-can-ai-be-deployed",
    category: "AI & Machine Learning",
    question: "Can AI applications be deployed to production cloud environments?",
    answer: "Yes. We package AI applications into optimized Docker containers and deploy them to cloud servers (AWS, GCP, DigitalOcean, or private VPS) with GPU or CPU acceleration, SSL endpoints, token authentication, and health monitoring."
  },

  // Software & Development
  {
    id: "faq-software-services-available",
    category: "Software & Development",
    question: "What software development services are available?",
    answer: "We engineer full-stack web applications, SaaS platforms, backend-only microservices, frontend-only user interfaces, cross-platform desktop applications (Windows/Linux/macOS), REST and GraphQL APIs, custom business management tools (CRM/ERP modules), and legacy codebase refactoring."
  },
  {
    id: "faq-custom-applications",
    category: "Software & Development",
    question: "Can INFINITE NORTHSTAR MH17 develop custom applications from scratch?",
    answer: "Yes. We handle the entire Software Development Lifecycle (SDLC) from initial requirements and architecture planning to database design, frontend and backend implementation, testing, deployment, and ongoing technical support."
  },
  {
    id: "faq-backend-only",
    category: "Software & Development",
    question: "Can backend-only development be undertaken?",
    answer: "Absolutely. If you already have a design team or frontend engineers, we can architect and deliver high-throughput backend APIs, database schemas, asynchronous task queues, and third-party integrations with clean OpenAPI documentation."
  },
  {
    id: "faq-frontend-only",
    category: "Software & Development",
    question: "Can frontend-only development be undertaken?",
    answer: "Yes. We translate Figma UI/UX designs into responsive, accessible, high-performance React/TypeScript frontends with smooth state management, pixel-perfect layouts, and clean API integration layers."
  },
  {
    id: "faq-apis-integrated",
    category: "Software & Development",
    question: "Can third-party APIs and services be integrated?",
    answer: "Yes. We routinely integrate payment gateways (Stripe, LemonSqueezy), messaging platforms (WhatsApp Business, Twilio, SendGrid), cloud storage, ERP/CRM backends, and AI service endpoints."
  },
  {
    id: "faq-bug-fixing",
    category: "Software & Development",
    question: "Can software bugs and performance bottlenecks be identified and fixed?",
    answer: "Yes. We conduct root-cause diagnostic debugging, reproduce intermittent defects, analyze server and database logs, and deploy targeted, verified code fixes to restore software stability."
  },
  {
    id: "faq-modernize-legacy",
    category: "Software & Development",
    question: "Can existing legacy applications be modernized?",
    answer: "Yes. We use incremental refactoring techniques (such as the Strangler Fig pattern) to update outdated dependencies, migrate legacy databases, and wrap older systems in modern REST APIs without disrupting day-to-day operations."
  },
  {
    id: "faq-database-design",
    category: "Software & Development",
    question: "Can databases be designed, optimized, and integrated?",
    answer: "Yes. We design normalized relational schemas (PostgreSQL, MySQL, SQLite) and flexible NoSQL models (MongoDB, Redis), optimize slow queries through indexing, and configure automated migration pipelines."
  },

  // Automation & Productivity
  {
    id: "faq-business-workflows-automated",
    category: "Automation & Productivity",
    question: "Can repetitive business workflows be automated?",
    answer: "Yes. We eliminate manual digital busywork by building automated event pipelines using Python and platforms like n8n or Make to automatically sync records across software, parse incoming emails, generate notifications, and update databases."
  },
  {
    id: "faq-excel-tasks-automated",
    category: "Automation & Productivity",
    question: "Can Excel tasks and spreadsheet workflows be automated?",
    answer: "Yes. We build custom VBA macros, Power Query data transformation pipelines, automated multi-file consolidators, and dynamic dashboards that reduce hours of tedious spreadsheet work into a single automated click."
  },
  {
    id: "faq-custom-saas",
    category: "Automation & Productivity",
    question: "Can custom SaaS applications and client portals be developed?",
    answer: "Yes. We engineer complete SaaS architectures with user authentication, organization workspaces, subscription billing, tenant data isolation, and admin management dashboards."
  }
];
