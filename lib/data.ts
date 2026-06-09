// Single source of truth for all portfolio content.
// Keeping content here keeps the components purely presentational.

export const profile = {
  name: "Paras Sachdeva",
  role: "Software Engineer",
  // High-impact hero line — the professional identity in one breath.
  tagline: "I build scalable, fault-tolerant systems",
  taglineAccent: "and the agentic AI that runs on them.",
  blurb:
    "Software Engineer with 3+ years shipping distributed microservices for 60M+ users at Samsung under strict availability SLAs. Currently pursuing an MS in CS at Purdue and building LLM-powered, agentic AI platforms.",
  location: "Purdue University · West Lafayette, IN",
  email: "parassachdeva527@gmail.com",
  phone: "219-368-2500",
  socials: {
    github: "https://github.com/Parassa6015",
    linkedin: "https://linkedin.com/in/parassachdeva6015",
  },
};

// Headline metrics for the impact strip.
export const metrics = [
  { value: "60M+", label: "Monthly active users supported" },
  { value: "40%", label: "Operational cost reduction (~$100K/yr)" },
  { value: "3+", label: "Years building distributed systems" },
  { value: "3.84", label: "Graduate GPA at Purdue" },
];

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "AI Engineer Intern",
    company: "Silicon Tech Solutions",
    location: "Remote, US",
    period: "Sep 2025 — Mar 2026",
    points: [
      "Designed and delivered an end-to-end agentic AI solution for Cleartrip, automating catered travel workflows with LLM agents capable of multi-step reasoning, tool use, and decision orchestration.",
      "Led system design — agent architecture, tool interfaces, state management, and fallback strategies — translating business requirements into a scalable, production-ready pipeline.",
      "Shipped the initial release on schedule, then supported the live product through patches, production-issue resolution, and incremental feature delivery post-launch.",
      "Drove prompt engineering, evaluation frameworks, and agent-reliability improvements to reduce hallucination and raise task-completion rate across dynamic travel-domain queries.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Samsung Research Institute",
    location: "Noida, India",
    period: "Jul 2022 — Jul 2024",
    points: [
      "Owned and resolved Sev-1 / Sev-2 production incidents for Samsung Health services serving 60M+ monthly active users on Java + Spring Boot backends, sustaining high availability under strict SLAs.",
      "Performed deep root-cause analysis across distributed microservices using distributed tracing, logs, and ADB to isolate on-device failures and API regressions and prevent repeat incidents.",
      "Improved resilience and latency by tuning caching, load balancing, and asynchronous message-queue communication across high-traffic services.",
      "Migrated critical workflows to centralized, containerized infrastructure with Docker + CI/CD — cutting operational costs by 40% (~$100K/yr) while improving reliability and deployment speed.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Samsung Research Institute",
    location: "Noida, India",
    period: "Jan 2022 — Jun 2022",
    points: [
      "Facilitated debugging of production and pre-release issues and built API integration test scenarios for Knox Enterprise services, increasing automated test coverage by 25%.",
      "Designed lightweight internal utilities that reduced manual QA effort by 20% and improved release confidence.",
    ],
  },
];

export type Project = {
  title: string;
  meta: string;
  description: string;
  stack: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    title: "Sipwise — AI Party Planning System",
    meta: "Hackathon · Social Impact Award Winner",
    description:
      "A full-stack AI party-planning PWA for young adults curious about alcohol — closing the gap that awareness education targets quitters, not curious first-timers. Curated a 5,000+ beverage dataset and engineered prompt pipelines that factor guest preferences, allergies, budget, and host constraints into context-aware recommendations.",
    stack: ["Next.js", "React", "OpenAI API", "MongoDB", "Prompt Engineering"],
  },
  {
    title: "Agentic Data Intelligence System",
    meta: "Multi-Agent Platform · 2026",
    description:
      "A multi-agent system for automated data extraction, transformation, and insight generation. Implemented MCP tool integrations for API/database access and designed planner, worker, and validator agents to orchestrate multi-step extraction and analysis workflows.",
    stack: ["Python", "FastAPI", "OpenAI / Gemini", "MCP Tools", "PostgreSQL", "Docker"],
  },
];

export const skillGroups = [
  {
    title: "Backend & Systems",
    items: ["Java", "Spring Boot", "Python", "Node.js", "REST APIs", "Microservices", "Linux"],
  },
  {
    title: "AI & Agentic Systems",
    items: ["LLM Applications", "Multi-Agent Workflows", "Agent Orchestration", "Prompt Engineering", "OpenAI SDK", "Gemini SDK", "MCP Tooling", "Claude SDK"],
  },
  {
    title: "System Design",
    items: ["High Availability & SLAs", "Fault Tolerance", "Distributed Caching", "Load Balancing", "Rate Limiting", "Message Queues", "Distributed Tracing", "Event-Driven Architecture"],
  },
  {
    title: "Cloud, Data & Frontend",
    items: ["AWS (EC2, RDS, Lambda, S3)", "Docker", "CI/CD", "PostgreSQL", "MongoDB", "TypeScript", "React", "React Native"],
  },
];

export const education = [
  {
    degree: "MS, Computer Science",
    school: "Purdue University",
    detail: "GPA 3.84 / 4.0",
    period: "Jul 2024 — May 2026",
  },
  {
    degree: "B.Tech, Information Technology",
    school: "Amity University",
    detail: "GPA 3.5 / 4.0",
    period: "Jul 2018 — May 2022",
  },
];
