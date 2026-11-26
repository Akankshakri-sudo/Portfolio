export const personalInfo = {
  name: "Akanksha Kumari",
  role: "Computer Science Engineering Student | Software Developer",
  tagline: "Building practical software solutions using Python, backend systems, APIs, databases, and AI integration.",
  heroHeadline: "Building Intelligent Software & Backend Solutions",
  heroSubheading: "I'm a software developer focused on Python, backend systems, APIs, automation, and AI-powered applications. I enjoy turning ideas into practical, reliable software.",
  aboutHeading: "About Me",
  aboutText: [
    "I'm Akanksha, a Computer Science Engineering student and software developer interested in backend engineering, automation, AI integration, and building useful applications.",
    "I work on projects that combine programming, APIs, database systems, and modern technologies. My focus is on understanding problems, designing practical solutions, and continuously improving my development skills."
  ],
  githubUrl: "https://github.com/Akankshakri-sudo",
  linkedinUrl: "https://linkedin.com/in/akanksha74/",
  fiverrUrl: "https://www.fiverr.com", // client can plug their specific fiverr handle
  email: "akanksha.dev.contact@gmail.com", // clean direct contact placeholder
  status: "Available for freelance projects & automation tasks",
  focusAreas: [
    { title: "Backend Engineering", desc: "Structured, modular server logic with clean architecture and robust error handling." },
    { title: "Python Development", desc: "Scripting, asynchronous programming, data manipulation, and automation pipelines." },
    { title: "REST APIs", desc: "Standards-compliant endpoints with strict request validation, JWT auth, and clean schemas." },
    { title: "AI Integration", desc: "LLM API pipelines, RAG implementations, vector similarity search, and chatbot flows." },
    { title: "Database Systems", desc: "Relational schema design, ORMs, indexing basics, and transactional integrity." },
    { title: "Software Testing", desc: "Automated unit tests, integration validation, and structured error handling." }
  ],
  strengths: [
    "Backend development",
    "REST API development",
    "Python programming",
    "Database integration",
    "Authentication systems",
    "AI and LLM API integration",
    "Software testing",
    "Problem-solving",
    "Learning new technologies"
  ]
};

export const techStack = [
  {
    category: "Languages",
    description: "Core languages used for backend logic, algorithms, and system scripting.",
    items: [
      { name: "Python", level: "Primary Focus", note: "FastAPI, Flask, Automation, AI pipelines", icon: "Code2" },
      { name: "Java", level: "Core", note: "Spring Boot, OOP, Enterprise Patterns", icon: "Coffee" },
      { name: "C++", level: "Foundational", note: "Data structures, memory concepts, performance", icon: "Binary" },
      { name: "SQL", level: "Relational", note: "Schema design, queries, joins, transactions", icon: "Database" }
    ]
  },
  {
    category: "Backend Frameworks",
    description: "Modern frameworks for developing robust, scalable web services and APIs.",
    items: [
      { name: "FastAPI", level: "Primary Focus", note: "Asynchronous APIs, Pydantic, OpenAPI docs", icon: "Zap" },
      { name: "Flask", level: "Experienced", note: "Lightweight microservices & AI inference bridges", icon: "Flame" },
      { name: "Spring Boot", level: "Core", note: "REST controllers, dependency injection, MVC", icon: "Layers" }
    ]
  },
  {
    category: "Frontend & UI",
    description: "Responsive interface technologies used to build clean developer dashboards.",
    items: [
      { name: "React", level: "Frontend Focus", note: "Component architecture, hooks, state", icon: "Atom" },
      { name: "Vite", level: "Build Tool", note: "Fast HMR and production bundling", icon: "Gauge" },
      { name: "Tailwind CSS", level: "Styling", note: "Modern utility-first responsive layouts", icon: "Palette" },
      { name: "JavaScript", level: "ES6+", note: "Asynchronous DOM and API consumption", icon: "FileCode" },
      { name: "HTML & CSS", level: "Foundational", note: "Semantic structure & responsive layouts", icon: "Layout" }
    ]
  },
  {
    category: "Databases & ORM",
    description: "Data storage, persistence models, and database migration tooling.",
    items: [
      { name: "PostgreSQL", level: "Production Relational", note: "Robust relational constraints and indexing", icon: "Database" },
      { name: "SQLite", level: "Development & Embedded", note: "Rapid prototyping and local persistence", icon: "HardDrive" },
      { name: "SQLAlchemy", level: "Python ORM", note: "Declarative models, sessions, Alembic migrations", icon: "Cpu" }
    ]
  },
  {
    category: "AI & Developer Tools",
    description: "Next-gen AI orchestration libraries, vector stores, and DevOps essentials.",
    items: [
      { name: "LangChain", level: "AI Framework", note: "Document loaders, prompt chains, text splitters", icon: "Brain" },
      { name: "LangGraph", level: "Agent Workflows", note: "Stateful multi-step retrieval & decision graphs", icon: "Network" },
      { name: "ChromaDB", level: "Vector Database", note: "Embeddings storage & semantic similarity search", icon: "Box" },
      { name: "Gemini API", level: "LLM Integration", note: "Multimodal & natural language reasoning", icon: "Sparkles" },
      { name: "Git & GitHub", level: "Version Control", note: "Feature branches, commits, pull requests", icon: "GitBranch" },
      { name: "Docker", level: "Containerization", note: "Environment reproducibility & isolation", icon: "Container" }
    ]
  }
];

export const projects = [
  {
    id: "autoapex",
    title: "AutoApex — Car Dealership Inventory Management System",
    shortTitle: "AutoApex",
    badge: "Featured Full-Stack Project",
    category: "Automotive & Inventory Management",
    role: "Full-Stack / Backend Development",
    accentColor: "from-blue-500 to-indigo-600",
    borderAccent: "group-hover:border-blue-500/50",
    glowAccent: "rgba(59, 130, 246, 0.15)",
    statusNote: "Development Project & Architectural Case Study",
    mockupType: "automotive-dashboard",
    summary: "A full-stack vehicle inventory management application designed to manage dealership vehicles, inventory information, and user operations through a structured backend and modern frontend.",
    overview: "AutoApex is a modular car dealership inventory system designed to solve the chaos of tracking vehicles across intake, staging, and sale. It bridges a high-performance Python FastAPI backend with an intuitive React dashboard, emphasizing strict schema validation, secure token-based authentication, and structured database operations.",
    problemStatement: "Automotive dealerships often struggle with disconnected spreadsheets or clunky legacy systems for tracking car inventory, pricing status, vehicle identification numbers (VINs), and user roles. Staff need a streamlined, reliable solution to monitor inventory status in real time without manual data errors.",
    solution: "Built a tiered full-stack application featuring a FastAPI REST API backed by PostgreSQL/SQLite via SQLAlchemy, paired with a React + Vite frontend. Implemented JWT authentication, role-based access control, automated database migrations using Alembic, and extensive automated test suites with Vitest and Pytest.",
    technologies: [
      "Python", "FastAPI", "SQLAlchemy", "Alembic", "Pydantic", "JWT", 
      "React", "Vite", "Tailwind CSS", "Axios", "SQLite", "PostgreSQL", "Vitest"
    ],
    features: [
      "Authentication and authorization with secure JWT access tokens",
      "Vehicle inventory management with VIN, make, model, year, and price tracking",
      "Full RESTful CRUD APIs with automatic OpenAPI (Swagger) documentation",
      "Strict input validation and serialization using Pydantic models",
      "Database integration with SQLAlchemy ORM and Alembic migration scripts",
      "Interactive filtering by make, condition, price range, and availability status",
      "Seamless frontend-backend communication using Axios with interceptors",
      "Automated testing suite covering unit and integration endpoints"
    ],
    architecture: {
      layers: [
        { name: "Frontend Client", tech: "React + Vite + Tailwind CSS", desc: "Interactive inventory grid, status filters, and admin management UI." },
        { name: "API Router Layer", tech: "FastAPI APIRouter", desc: "Endpoint routing, request validation via Pydantic, and JWT auth guards." },
        { name: "Service Business Layer", tech: "Python Business Logic", desc: "Inventory business rules, price calculations, and stock validation." },
        { name: "Repository / Database Layer", tech: "SQLAlchemy ORM + PostgreSQL/SQLite", desc: "Data persistence, relationship mapping, and migration management." }
      ],
      flow: "Frontend UI ➔ API Router ➔ Service Layer ➔ Repository / Database Layer"
    },
    contributions: [
      "Designed the relational database schema for vehicles, categories, and user accounts.",
      "Engineered secure authentication workflows utilizing JWT tokens and password hashing.",
      "Implemented comprehensive CRUD REST endpoints with Pydantic request/response models.",
      "Constructed the responsive React dashboard with dynamic inventory filtering and status updates.",
      "Authored automated unit and integration tests to verify API endpoints and business constraints."
    ],
    challenges: [
      {
        challenge: "Handling complex inventory filters without performance degradation.",
        resolution: "Constructed dynamic SQLAlchemy queries with proper index considerations to handle multi-parameter filtering (price, year, status)."
      },
      {
        challenge: "Maintaining synchronized database states across development iterations.",
        resolution: "Configured Alembic migration scripts to track schema evolutions systematically and prevent data corruption."
      }
    ],
    githubRepo: "https://github.com/Akankshakri-sudo"
  },
  {
    id: "cerevia",
    title: "CEREVIA 2.0 — AI-Powered Mental Wellness Platform",
    shortTitle: "CEREVIA 2.0",
    badge: "Multi-Service Architecture",
    category: "AI & Mental Health Tech",
    role: "Backend & AI Integration",
    accentColor: "from-purple-500 to-indigo-500",
    borderAccent: "group-hover:border-purple-500/50",
    glowAccent: "rgba(168, 85, 247, 0.15)",
    statusNote: "Multi-Service Development Project & AI Prototype",
    mockupType: "wellness-platform",
    summary: "A multi-service application combining mood tracking, journaling, AI chatbot interactions, analytics, and wellness-related features.",
    overview: "CEREVIA 2.0 explores how distributed micro-services can collaborate to provide a holistic mental wellness companion. By leveraging Python Flask for natural language processing and LLM inference, C++ for high-performance core processing, and Java Spring Boot for longitudinal analytics, the system offers sentiment-aware mood tracking and therapeutic reflections.",
    problemStatement: "Individuals experiencing stress often lack accessible, private tools to record daily feelings, recognize emotional triggers over time, and receive non-judgmental conversational reflections without privacy compromises.",
    solution: "Engineered a multi-service platform where users log journal entries and moods. Entries are analyzed using VADER sentiment analysis and enriched with contextual recommendations via the Google Gemini API. The multi-service structure separates conversational AI workloads from transactional data.",
    technologies: [
      "C++", "Python", "Flask", "Java Spring Boot", "Gemini API", 
      "SQLite", "VADER Sentiment", "HTML", "CSS", "JavaScript"
    ],
    features: [
      "Mood tracking and historical emotional trends visualization",
      "Private digital journaling with automated sentiment polarity scoring",
      "AI-powered supportive conversational chatbot integrated with Gemini API",
      "Mood-based personalized wellness recommendations and reflections",
      "Interactive guided breathing exercise interface with visual pacing",
      "Multi-service backend architecture separating AI, analytics, and data",
      "RESTful backend API communication across language boundaries",
      "Structured local database integration for privacy-first persistence"
    ],
    architecture: {
      layers: [
        { name: "C++ Backend / API", tech: "C++ Micro-Core", desc: "Core business calculations, low-latency processing, and database interface." },
        { name: "Python Flask Service", tech: "Flask + VADER + Gemini API", desc: "Natural language processing, sentiment extraction, and AI conversational handler." },
        { name: "Java Spring Boot Service", tech: "Spring Boot REST", desc: "Analytics service tracking longitudinal mood patterns and reporting." },
        { name: "Client Interface", tech: "Modern Web UI", desc: "Calm, soothing interface with breathing guides, mood logs, and AI chat." }
      ],
      flow: "C++ Backend/API ➔ Database  |  Python Flask ➔ Chatbot / Sentiment  |  Java Spring Boot ➔ Analytics Service"
    },
    contributions: [
      "Developed the Python Flask microservice integrating Google Gemini API with conversational safety guardrails.",
      "Integrated VADER sentiment analysis to score daily journal entries and classify emotional trajectories.",
      "Designed clean API contracts for communication between the Flask AI service and core backend services.",
      "Crafted an interactive, calming web UI with dedicated breathing visualizer and mood trend charts."
    ],
    challenges: [
      {
        challenge: "Coordinating data formats between Python, C++, and Java microservices.",
        resolution: "Standardized on clean, strict JSON payloads with explicit schema validation to avoid serialization mismatches."
      },
      {
        challenge: "Preventing repetitive or generic AI chatbot responses for vulnerable mood logs.",
        resolution: "Formulated structured system prompts with few-shot empathetic examples and VADER score context passing."
      }
    ],
    githubRepo: "https://github.com/Akankshakri-sudo"
  },
  {
    id: "doc-aware-rag",
    title: "Doc-Aware RAG — Intelligent Document Question Answering",
    shortTitle: "Doc-Aware RAG",
    badge: "AI & Vector Search",
    category: "Retrieval-Augmented Generation",
    role: "AI / Backend Development",
    accentColor: "from-cyan-500 to-blue-600",
    borderAccent: "group-hover:border-cyan-500/50",
    glowAccent: "rgba(6, 182, 212, 0.15)",
    statusNote: "AI Architecture & Retrieval Prototype",
    mockupType: "rag-interface",
    summary: "An AI-powered document retrieval and question-answering system that enables users to retrieve relevant information from documents and interact with their content through natural language.",
    overview: "Doc-Aware RAG addresses the hallucination problem in standard LLMs by grounding responses strictly in user-supplied documents. Built using LangChain, LangGraph, and ChromaDB, the system chunks long-form documents, generates dense vector embeddings, executes semantic similarity lookups, and orchestrates multi-step retrieval workflows with web search fallback.",
    problemStatement: "Organizations and students waste significant hours skimming massive PDF reports, research papers, and technical manuals to find specific facts, while standard AI models often generate incorrect or ungrounded answers.",
    solution: "Created an intelligent RAG pipeline that digests PDFs and text files, breaks them into semantically coherent chunks, indexes them into a local ChromaDB vector store, and employs LangGraph for stateful query routing. If the document doesn't contain the answer, it seamlessly falls back to real-time search.",
    technologies: [
      "Python", "LangChain", "ChromaDB", "LangGraph", "Pydantic", "Tavily", "DuckDuckGo"
    ],
    features: [
      "Document-aware question answering with direct in-text citations",
      "Retrieval-Augmented Generation pipeline minimizing hallucinations",
      "Configurable semantic document chunking with sliding character overlaps",
      "Fast vector search and cosine similarity ranking via ChromaDB",
      "Context-aware multi-step retrieval state graph powered by LangGraph",
      "Structured response validation using Pydantic models",
      "Intelligent fallback to web search (DuckDuckGo / Tavily) when document knowledge is insufficient"
    ],
    architecture: {
      layers: [
        { name: "Document Ingestion", tech: "LangChain Document Loaders", desc: "PDF/text extraction, recursive chunking, and metadata tagging." },
        { name: "Embedding & Storage", tech: "ChromaDB + Vector Embeddings", desc: "High-dimensional vector generation and semantic persistence." },
        { name: "State Graph Orchestrator", tech: "LangGraph State Machine", desc: "Decides whether document context is sufficient or if web fallback is required." },
        { name: "Response Synthesizer", tech: "LLM + Pydantic Schema", desc: "Produces factually grounded answers with source chunk references." }
      ],
      flow: "Doc Ingestion ➔ Recursive Chunking ➔ ChromaDB Vector Store ➔ LangGraph Orchestrator ➔ Answer + Citations"
    },
    contributions: [
      "Configured the document loading and recursive text splitting pipeline with optimal chunk overlap parameters.",
      "Engineered vector retrieval workflows using ChromaDB for sub-second semantic search.",
      "Implemented a LangGraph state machine to route queries between local vector documents and web fallback.",
      "Structured output parsing using Pydantic to ensure all answers provide direct citation references."
    ],
    challenges: [
      {
        challenge: "Retrieving irrelevant context chunks for ambiguous user questions.",
        resolution: "Fine-tuned chunk size to 600 characters with 100 character overlap and applied similarity threshold filtering before passing context to the prompt."
      },
      {
        challenge: "Handling questions where the document lacks any relevant facts.",
        resolution: "Integrated a fallback conditional node in LangGraph to trigger DuckDuckGo search rather than generating speculative answers."
      }
    ],
    githubRepo: "https://github.com/Akankshakri-sudo"
  },
  {
    id: "skillswap",
    title: "SkillSwap — Peer-to-Peer Skill Exchange Platform",
    shortTitle: "SkillSwap",
    badge: "Enterprise Java Architecture",
    category: "Community & Peer Learning",
    role: "Java Backend Development",
    accentColor: "from-emerald-500 to-teal-600",
    borderAccent: "group-hover:border-emerald-500/50",
    glowAccent: "rgba(16, 185, 129, 0.15)",
    statusNote: "Backend Web Service & Educational Project",
    mockupType: "community-platform",
    summary: "A web application concept and software project designed to help people exchange knowledge, discover skills, and connect with others who want to learn or teach.",
    overview: "SkillSwap provides a reciprocal marketplace where individuals trade skills without financial barriers—for instance, exchanging Python programming lessons for conversational Spanish. The application emphasizes structured backend design with Java Spring Boot, clean domain-driven architecture, and RESTful contract consistency.",
    problemStatement: "Learning new skills can be financially prohibitive, yet millions of individuals possess valuable skills they are willing to share in exchange for learning something new. Existing platforms focus on monetary transactions rather than mutual reciprocal learning.",
    solution: "Developed a robust Spring Boot backend featuring modular service layers, JPA repository mapping, relational database storage, and REST APIs for managing user profiles, skill listings, discovery queries, and reciprocal exchange proposals.",
    technologies: [
      "Java", "Spring Boot", "REST APIs", "Maven", "SQL", "HTML", "CSS", "JavaScript"
    ],
    features: [
      "User profile management and capability listings (Teaching vs. Learning)",
      "Categorized skill catalog with search and keyword filtering",
      "Skill discovery engine matching users with complementary learning needs",
      "Bidirectional learning request workflow with accept/decline state machine",
      "Structured skill exchange session tracking and status updates",
      "Clean RESTful backend adhering to MVC and Service-Repository design patterns",
      "Relational data persistence with relational constraints and transactional integrity"
    ],
    architecture: {
      layers: [
        { name: "Frontend Presentation", tech: "HTML5, CSS3, Modern JavaScript", desc: "Interactive skill cards, category tags, user discovery dashboard." },
        { name: "REST Controllers", tech: "Spring Boot @RestController", desc: "Endpoint routing, HTTP status handling, and DTO data transfer objects." },
        { name: "Service Layer", tech: "Spring Service Components", desc: "Exchange validation, matching heuristics, and user status lifecycles." },
        { name: "Repository / Persistence", tech: "Spring Data JPA & SQL", desc: "Entity mappings, relational schemas, queries, and transactions." }
      ],
      flow: "Frontend UI ➔ Spring Boot Controllers ➔ Service Layer ➔ Spring Data JPA ➔ SQL Database"
    },
    contributions: [
      "Engineered the core Spring Boot REST API endpoints for user profiles, skills, and exchange proposals.",
      "Designed the relational database schema representing reciprocal user-to-skill relationships.",
      "Implemented clean Service-Repository architectural separation to isolate business logic.",
      "Developed a prototype frontend interface showcasing interactive skill discovery and request cards."
    ],
    challenges: [
      {
        challenge: "Managing circular relationships between mutual skill exchange requests.",
        resolution: "Designed a clean exchange state entity with explicit requester/provider roles and status enums to manage proposal lifecycles without data loops."
      },
      {
        challenge: "Ensuring clean data transfer between frontend and Spring controllers.",
        resolution: "Used dedicated Data Transfer Objects (DTOs) with validation annotations to protect internal entity structures."
      }
    ],
    githubRepo: "https://github.com/Akankshakri-sudo"
  }
];

export const developmentSteps = [
  {
    step: "01",
    title: "Understand the Problem",
    desc: "Analyze the core requirements, break down constraints, and identify the root problem before writing a single line of code.",
    icon: "Target",
    badge: "Discovery & Analysis",
    deliverables: "Requirements doc, boundary definition, user flow map"
  },
  {
    step: "02",
    title: "Plan the Solution",
    desc: "Break requirements into modular components, map out clean RESTful API contracts, and design relational database schemas.",
    icon: "Compass",
    badge: "Architecture & Design",
    deliverables: "Data schema, API contracts, entity-relationship diagrams"
  },
  {
    step: "03",
    title: "Build",
    desc: "Develop robust backend services, integrate third-party APIs, configure persistence layers, and connect responsive user interfaces.",
    icon: "Code",
    badge: "Clean Implementation",
    deliverables: "Modular code, ORM models, API routes, frontend integration"
  },
  {
    step: "04",
    title: "Test",
    desc: "Validate functionality systematically, handle edge cases and malformed inputs, and write automated tests for key endpoints.",
    icon: "ShieldCheck",
    badge: "Quality Assurance",
    deliverables: "Unit tests, API boundary tests, validation guards"
  },
  {
    step: "05",
    title: "Improve",
    desc: "Refine code organization, enhance error feedback, optimize queries, and author clear developer documentation.",
    icon: "Sparkles",
    badge: "Refinement & Docs",
    deliverables: "Clean documentation, Swagger UI schemas, clean README"
  }
];

export const services = [
  {
    id: "python-automation",
    title: "Python Automation",
    category: "Automation & Scripting",
    icon: "Terminal",
    accent: "from-blue-500/20 to-indigo-500/10",
    badge: "Fiverr High Demand",
    description: "Eliminate repetitive manual tasks with robust, scheduled, and reliable Python automation scripts.",
    deliverables: [
      "Repetitive task automation scripts",
      "File, folder, and directory processing workflows",
      "CSV, Excel, and JSON data transformations",
      "Custom Python utility and worker scripts"
    ],
    popularFor: "Data cleanup, scheduled batch jobs, spreadsheet pipelines",
    actionText: "Request Automation Script"
  },
  {
    id: "backend-development",
    title: "Backend Development",
    category: "Server Engineering",
    icon: "Server",
    accent: "from-emerald-500/20 to-teal-500/10",
    badge: "Core Speciality",
    description: "Build clean, structured, and performant backend services using modern Python frameworks.",
    deliverables: [
      "FastAPI asynchronous web applications",
      "Flask lightweight REST microservices",
      "RESTful API design & CRUD functionality",
      "Layered architecture with service/repository patterns"
    ],
    popularFor: "SaaS backends, web app APIs, data portals",
    actionText: "Discuss Backend Project"
  },
  {
    id: "api-integration",
    title: "API Integration",
    category: "System Connectivity",
    icon: "Workflow",
    accent: "from-cyan-500/20 to-blue-500/10",
    badge: "Reliable Integration",
    description: "Connect your applications to external services, payment gateways, or third-party platforms seamlessly.",
    deliverables: [
      "Third-party REST API integration & webhooks",
      "API request/response debugging & error handling",
      "Complex JSON data processing and serialization",
      "API connection troubleshooting & rate-limiting guards"
    ],
    popularFor: "External data sync, OAuth flows, webhook handlers",
    actionText: "Integrate Your APIs"
  },
  {
    id: "database-development",
    title: "Database Development",
    category: "Data & Storage",
    icon: "Database",
    accent: "from-amber-500/20 to-orange-500/10",
    badge: "Structured Storage",
    description: "Design relational database schemas, write optimized SQL queries, and implement ORM models.",
    deliverables: [
      "Structured SQL queries, joins, and aggregations",
      "SQLAlchemy / PostgreSQL / SQLite integration",
      "Full CRUD operations & transaction safety",
      "Data modeling, migrations, and relationship integrity"
    ],
    popularFor: "App databases, data migrations, schema cleanups",
    actionText: "Build Database Layer"
  },
  {
    id: "ai-integration",
    title: "AI Integration",
    category: "Intelligent Features",
    icon: "Sparkles",
    accent: "from-purple-500/20 to-pink-500/10",
    badge: "Modern AI Tech",
    description: "Integrate LLMs, AI chatbots, and document question-answering capabilities into your projects.",
    deliverables: [
      "LLM API integration (Gemini API, OpenAI format)",
      "Conversational AI chatbot prototypes & safety prompts",
      "Document-based question answering (RAG pipelines)",
      "AI-powered text analysis and feature prototyping"
    ],
    popularFor: "AI assistants, document search, intelligent summaries",
    actionText: "Add AI Features"
  },
  {
    id: "bug-fixing",
    title: "Bug Fixing & Code Support",
    category: "Maintenance & Fixes",
    icon: "Wrench",
    accent: "from-rose-500/20 to-red-500/10",
    badge: "Fast Turnaround",
    description: "Diagnose and resolve stubborn Python bugs, API errors, and backend integration bottlenecks.",
    deliverables: [
      "Python code debugging and runtime exception fixes",
      "API error resolution (4xx/5xx HTTP codes)",
      "Backend troubleshooting & database query fixes",
      "Small feature enhancements to existing codebases"
    ],
    popularFor: "Script crashes, broken endpoints, logic errors",
    actionText: "Fix Code Issues"
  }
];

export const githubRepositories = [
  {
    name: "AutoApex",
    description: "Full-stack automotive dealership inventory system with FastAPI, SQLAlchemy, JWT auth, and React dashboard.",
    language: "Python / React",
    stars: "Featured",
    tags: ["FastAPI", "PostgreSQL", "React", "JWT", "TailwindCSS"],
    url: "https://github.com/Akankshakri-sudo"
  },
  {
    name: "Doc-Aware-RAG",
    description: "Intelligent document retrieval and question answering system using LangChain, ChromaDB, and LangGraph.",
    language: "Python",
    stars: "AI / RAG",
    tags: ["LangChain", "ChromaDB", "LangGraph", "VectorSearch"],
    url: "https://github.com/Akankshakri-sudo"
  },
  {
    name: "CEREVIA-Wellness",
    description: "Multi-service mental wellness prototype combining mood logging, VADER sentiment, and Gemini conversational assistant.",
    language: "Python / C++ / Java",
    stars: "Multi-Service",
    tags: ["Flask", "Gemini-API", "Spring-Boot", "Sentiment-Analysis"],
    url: "https://github.com/Akankshakri-sudo"
  },
  {
    name: "SkillSwap-Platform",
    description: "Peer-to-peer reciprocal skill exchange web application engineered with Java Spring Boot and RESTful services.",
    language: "Java",
    stars: "Architecture",
    tags: ["Spring-Boot", "Java", "REST-API", "SQL", "MVC"],
    url: "https://github.com/Akankshakri-sudo"
  }
];
