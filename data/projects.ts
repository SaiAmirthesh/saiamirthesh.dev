export interface Project {
  id: string;
  name: string;
  tagline: string;
  category: "Full Stack" | "Backend" | "Cloud" | "Software";
  categories: string[];
  featured: boolean;
  year: string;
  duration: string;
  album: string;
  coverImage: string;
  technologies: string[];
  features?: string[];
  focus?: string[];
  overview: string;
  problem?: string;
  approach?: string;
  architecture?: string;
  githubUrl?: string | null;
  liveUrl?: string | null;
}

export const projectsData: Project[] = [
  {
    id: "expenseos",
    name: "ExpenseOS",
    tagline:
      "Collaborative financial vault and mobile expense management platform with automated settlement balances.",
    category: "Full Stack",
    categories: ["Full Stack", "Fintech", "Mobile"],
    featured: true,
    year: "2026",
    duration: "03:48",
    album: "Fintech & Ledger Systems",
    coverImage: "/images/split1.jpg",
    technologies: [
      "Java 25",
      "Spring Boot 4",
      "Spring Security",
      "PostgreSQL",
      "React Native",
      "Expo",
      "Docker",
    ],
    features: [
      "Personal expense tracking and spending analytics",
      "Equal, exact, and percentage group bill splitting",
      "Automated debt simplification and settlement balance engine",
      "Offline-first mobile application with fast local storage",
    ],
    focus: ["Settlement Algorithms", "Mobile Architecture", "Spring Boot 4", "Offline State"],
    overview:
      "A collaborative financial vault and personal expense management platform for tracking spending, splitting group bills, settling balances, and visualizing financial activity across web and mobile.",
    problem:
      "Group bill splitting often suffers from complex non-transitive debt cycles and slow offline synchronization in mobile network dead zones.",
    approach:
      "Constructed an automated settlement balance engine paired with an offline-first mobile client using MMKV local storage and TanStack Query optimistic mutations.",
    architecture:
      "Containerized Java 25 & Spring Boot 4 REST services with PostgreSQL persistence, connected to an Expo React Native mobile client with Expo Router navigation.",
    githubUrl: "https://github.com/SaiAmirthesh/ExpenseOS",
    liveUrl: "https://expense-os-orpin.vercel.app",
  },
  {
    id: "cloudvault",
    name: "CloudVault",
    tagline:
      "Secure file management and sharing platform with MinIO object storage and password-protected share links.",
    category: "Cloud",
    categories: ["Cloud", "Backend", "Security"],
    featured: true,
    year: "2026",
    duration: "03:24",
    album: "Cloud & Object Infrastructure",
    coverImage: "/images/split2.jpg",
    technologies: ["Java", "Spring Boot", "PostgreSQL", "MinIO", "JWT", "Docker"],
    features: [
      "S3-compatible object storage via MinIO cluster",
      "Granular file ownership and metadata engine",
      "Encrypted share links with optional expiration and password protection",
      "JWT-authenticated secure access gateway",
    ],
    focus: ["Object Storage", "Link Cryptography", "Containerization", "Access Control"],
    overview:
      "A secure file management and sharing platform focused on file ownership, object storage, metadata management, and secure share links.",
    problem:
      "Cloud storage solutions require granular access delegation without exposing direct S3 bucket credentials or unauthenticated blob URLs.",
    approach:
      "Implemented an intermediary tokenized gateway that issues time-expiring, password-protected presigned URLs for MinIO object buckets with full audit logging.",
    architecture:
      "Spring Boot service layer handling metadata in PostgreSQL and streaming binary payloads to containerized MinIO object storage clusters.",
    githubUrl: "https://github.com/SaiAmirthesh/CloudVault",
    liveUrl: "https://cloudvault-ecru.vercel.app",
  },
  {
    id: "educonflux",
    name: "EduConflux",
    tagline:
      "AI-powered education operations platform combining academic operations, communication, and RBAC.",
    category: "Full Stack",
    categories: ["Full Stack", "Education", "Backend"],
    featured: true,
    year: "2026",
    duration: "04:12",
    album: "Enterprise & RBAC Platforms",
    coverImage: "/images/split3.jpg",
    technologies: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "PostgreSQL",
      "React",
      "JWT",
      "Docker",
    ],
    features: [
      "Enterprise backend architecture following Clean Architecture & SOLID",
      "Hierarchical Role-Based Access Control (RBAC)",
      "Academic operations, course materials, and scheduling",
      "Containerized multi-service Docker Compose infrastructure",
    ],
    focus: ["Clean Architecture", "SOLID Principles", "Enterprise Security", "Modular Design"],
    overview:
      "A unified platform combining academic operations, communication, collaboration, classroom functionality, and AI assistance for educational institutions.",
    problem:
      "Institutions struggle with disconnected tools for attendance, coursework, grading, and communication without unified authorization.",
    approach:
      "Designed a modular enterprise system implementing Clean Architecture principles with granular domain isolation and role-based policies.",
    architecture:
      "Spring Boot backend with Spring Security and Hibernate ORM over PostgreSQL, paired with a React frontend.",
    githubUrl: "https://github.com/SaiAmirthesh",
    liveUrl: "https://edu-conflux.vercel.app/",
  },
  {
    id: "nirvana",
    name: "Nirvana",
    tagline:
      "Ultra-low-latency, AI-driven emergency response coordinator automating triage, OSRM routing, and sub-800ms dispatch.",
    category: "Full Stack",
    categories: ["Agentic AI", "Real-Time", "Systems"],
    featured: true,
    year: "2026",
    duration: "02:58",
    album: "Autonomous Dispatch & AI",
    coverImage: "/images/split4.jpg",
    technologies: [
      "TypeScript",
      "React",
      "Node.js",
      "Express",
      "LangGraph",
      "Groq LLM",
      "OSRM",
      "SSE",
      "Leaflet",
    ],
    features: [
      "Sub-800ms autonomous emergency triage using Llama 3.3 70B with deterministic failsafe fallback",
      "Spatial pruning via H3 / Haversine and real-world road network routing with OSRM polylines",
      "Multi-criteria dispatch agent ranking rescue teams by equipment capability and traffic-weighted ETA",
      "1Hz Server-Sent Events (SSE) live fleet telemetry and interactive Leaflet tactical map",
    ],
    focus: ["Agentic AI", "Low-Latency Orchestration", "Geospatial Routing", "SSE Streaming"],
    overview:
      "An ultra-low-latency, AI-driven emergency response coordinator that removes human bottlenecks in CAD dispatch by parsing unstructured distress calls, pruning capable rescue units, computing real road routes, and streaming live 1Hz telemetry.",
    problem:
      "Traditional emergency dispatch suffers from 3–7 minute human triage delays, fragmented communication chains, and straight-line distance approximations that ignore real road topology.",
    approach:
      "Built a 5-stage autonomous dispatch pipeline powered by Groq Llama 3.3 structured extraction, spatial radius pruning, OSRM road-graph routing, and a multi-criteria decision agent with deterministic fallback.",
    architecture:
      "React + Vite + Leaflet tactical EOC dashboard connected to a Node.js/Express orchestrator, Groq & Gemini AI agents, OSRM routing engine, and an SSE telemetry simulation hub.",
    githubUrl: "https://github.com/SaiAmirthesh/Nirvana",
    liveUrl: "https://nirvanaai-coral.vercel.app/",
  },
];
