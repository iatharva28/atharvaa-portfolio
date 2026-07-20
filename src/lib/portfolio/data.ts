import {
  Github,
  Linkedin,
  Mail,
  Code2,
  Server,
  Brain,
  Cloud,
  Database,
  Wrench,
  Layers,
  Cpu,
  LineChart,
  Trophy,
  Award,
  GraduationCap,
  Github as GithubIcon,
  Star,
  Flame,
  type LucideIcon,
} from "lucide-react";
import type {
  NavLink,
  SocialLink,
  SkillCategory,
  ExperienceItem,
  EducationItem,
  Certification,
  Achievement,
  Project,
  FeaturedProject,
} from "@/types/portfolio";

export const PERSON = {
  name: "Atharva Honkhambe",
  fullName: "Atharva Ajay Honkhambe",
  initials: "AH",
  role: "AI/ML Software Engineer",
  focus: "LLM Infrastructure · Agentic AI · RAG Systems · Distributed Systems",
  email: "atharvahonkhambe@gmail.com",
  phone: "+91 72192 08748",
  location: "Pune, India — Open to Relocation",
  github: "https://github.com/atharvahonkhambe",
  linkedin: "https://www.linkedin.com/in/atharvahonkhambe",
  leetcode: "https://leetcode.com/atharvahonkhambe",
  resumeUrl: "/resume.pdf",
  bio: "AI/ML Software Engineer specializing in production LLM infrastructure, agentic systems, and RAG workflows. I build the kind of inference platforms, evaluation harnesses, and distributed data pipelines that ship AI products reliably at scale — from Kubernetes-hosted serving to red-teaming harnesses that catch policy failures before production.",
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/atharvahonkhambe", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/atharvahonkhambe", icon: Linkedin },
  { label: "Email", href: "mailto:atharvahonkhambe@gmail.com", icon: Mail },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Python", "C++", "Java", "TypeScript", "Go", "SQL", "Bash"],
  },
  {
    title: "AI / ML",
    icon: Brain,
    skills: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "SciPy",
      "Statsmodels",
      "JAX",
    ],
  },
  {
    title: "LLMs & Agentic AI",
    icon: Cpu,
    skills: [
      "LangChain",
      "LlamaIndex",
      "RAG",
      "Agentic AI",
      "Vector Search",
      "Prompt Engineering",
      "Model Evaluation",
      "MLflow",
      "Constitutional AI",
    ],
  },
  {
    title: "Backend Engineering",
    icon: Server,
    skills: [
      "FastAPI",
      "Flask",
      "Node.js",
      "REST APIs",
      "Microservices",
      "OAuth2",
      "RBAC",
    ],
  },
  {
    title: "Frontend",
    icon: Layers,
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Data & Distributed Systems",
    icon: LineChart,
    skills: ["Spark", "Kafka", "Flink", "Airflow", "Distributed Computing"],
  },
  {
    title: "Cloud & Infrastructure",
    icon: Cloud,
    skills: [
      "Google Cloud (GCP)",
      "AWS",
      "Azure",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Linux",
      "CI/CD",
    ],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["PostgreSQL", "Redis", "MongoDB", "SQL", "NoSQL", "Vector DBs"],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: ["Git", "GitHub Actions", "Power BI", "MLflow", "Linux"],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Rebecca Everlene Trust Company",
    role: "Software Engineer",
    duration: "Oct 2024 — Jul 2025",
    location: "Remote",
    technologies: ["Python", "GCP", "Kubernetes", "LangChain", "Spark", "Kafka", "MLflow", "Docker", "OAuth2"],
    achievements: [
      "Architected Python and SQL-driven LLM inference platforms on GCP supporting enterprise-scale AI workloads with low-latency, highly reliable model-serving infrastructure.",
      "Designed production-grade RAG and agentic AI workflows using LangChain, Spark, Kafka, and vector retrieval to automate document intelligence and fraud analytics.",
      "Engineered secure microservices with Python, Flask, OAuth2, and RBAC — containerized with Docker and deployed via Git CI/CD.",
      "Delivered MLflow LLM evaluation frameworks and automated Power BI reporting that strengthened model governance and gave stakeholders real-time operational insight.",
    ],
    metrics: [
      { label: "Recommendation quality", value: "+15%" },
      { label: "Processing throughput", value: "+30%" },
      { label: "Service reliability", value: "+20%" },
    ],
  },
  {
    company: "NASA LSpace Program",
    role: "Software Engineer (NASA-funded)",
    duration: "Jan 2024 — Apr 2024",
    location: "Remote",
    technologies: ["Python", "SQL", "Spark", "Airflow", "Time-series"],
    achievements: [
      "Built scalable ETL pipelines for large-scale LIGO/Virgo time-series datasets with modular, fault-tolerant components.",
      "Applied statistical signal extraction to noisy, high-frequency data to support downstream mathematical modeling.",
      "Benchmarked pipeline loads to validate robustness under varying high-frequency data constraints.",
    ],
    metrics: [{ label: "System throughput", value: "+60%" }],
  },
  {
    company: "Atharva Agro",
    role: "Founding Software Engineer",
    duration: "May 2019 — Aug 2022",
    location: "Pune, India",
    technologies: ["Python", "SQL", "Spark", "Flink", "PyTorch", "Keras", "Power BI", "CI/CD"],
    achievements: [
      "Architected large-scale data pipelines using Python, SQL, Spark, and Flink to support real-time financial analytics across business units.",
      "Deployed machine learning solutions using PyTorch, Keras, Random Forests, SVMs, and Neural Networks, improving prediction reliability.",
      "Built Power BI dashboards and automated CI/CD validation workflows that reduced manual reporting effort and accelerated experimentation cycles.",
      "Advised leadership by translating quantitative analysis into actionable business strategy.",
    ],
  },
  {
    company: "Vishwakarma Institute of Information Technology",
    role: "Machine Learning Engineer Intern",
    duration: "Jan 2022 — May 2022",
    location: "Pune, India",
    technologies: ["Python", "PyTorch", "CNNs", "Transfer Learning", "C++"],
    achievements: [
      "Developed a plant disease detection model using CNNs and transfer learning.",
      "Slashed inference latency through C++ optimization of the model serving path.",
    ],
    metrics: [
      { label: "F1-score", value: "0.91" },
      { label: "Inference latency", value: "−30%" },
    ],
  },
  {
    company: "Atlas Copco",
    role: "Software Engineer Intern",
    duration: "Aug 2021 — Jan 2022",
    location: "Pune, India",
    technologies: ["Python", "Java", "Flask", "SQL"],
    achievements: [
      "Built backend services for AR/VR warehouse systems using Python and Java.",
      "Reduced application latency by optimizing SQL queries and Flask-based services.",
    ],
    metrics: [{ label: "Operational efficiency", value: "+55%" }],
  },
];

export const FEATURED_PROJECT: FeaturedProject = {
  title: "LLMOps Red-Teaming & Safety Evaluation Framework",
  tagline:
    "An automated LLM red-teaming platform that generates adversarial test cases across safety dimensions and integrates safety checks directly into CI/CD deployment pipelines.",
  problem:
    "Production LLM deployments need a systematic, repeatable way to surface policy violations, jailbreaks, and unsafe outputs before they reach end users — without relying on manual review or after-the-fact incident reports.",
  architecture:
    "A FastAPI orchestration service drives Claude API-based adversarial generation using Constitutional AI principles. Generated test cases fan out across eight safety dimensions; results land in an MLflow tracking backend that doubles as a safety dashboard. Docker containers and GitHub Actions wire the entire pipeline into CI/CD so every model revision is gated on safety regressions.",
  solution:
    "Built an automated red-teaming platform that produces 10K+ adversarial test cases per run across 8 safety dimensions, with an MLflow-backed safety dashboard that surfaces policy violations pre-production. Integrated as a deployment gate, the framework reduced production rollbacks by 78%.",
  technologies: [
    "Python",
    "Claude API",
    "Constitutional AI",
    "MLflow",
    "FastAPI",
    "Docker",
    "GitHub Actions",
  ],
  impact: [
    "10K+ adversarial test cases generated per run across 8 safety dimensions",
    "94% of policy violations caught pre-production",
    "78% reduction in production rollbacks",
    "Safety regression gate integrated into every CI/CD deployment",
  ],
};

export const PROJECTS: Project[] = [
  {
    title: "AgriIntel — Multimodal Crop Intelligence Platform",
    description:
      "A multimodal RAG system pairing Claude Vision with a GCP-based forecasting agent to diagnose 40+ crop diseases and improve yield prediction accuracy.",
    techStack: ["Python", "Claude Vision API", "Multimodal RAG", "GCP Pub/Sub"],
    impact: "94% diagnosis accuracy across 40+ diseases · +31% yield prediction accuracy",
    githubUrl: "https://github.com/atharvahonkhambe",
    liveUrl: "https://github.com/atharvahonkhambe",
    videoUrl: "#",
    caseStudyUrl: "#",
  },
  {
    title: "Options Pricing & Greeks Calculator",
    description:
      "Quantitative framework implementing Black-Scholes, Binomial Tree, and Monte Carlo models for European options, with full Greeks and volatility surface analysis.",
    techStack: ["Python", "NumPy", "SciPy"],
    impact: "Black-Scholes · Binomial · Monte Carlo · Full Greeks · Volatility surface",
    githubUrl: "https://github.com/atharvahonkhambe",
    liveUrl: "https://github.com/atharvahonkhambe",
    videoUrl: "#",
    caseStudyUrl: "#",
  },
  {
    title: "Statistical Arbitrage Signal Exploration",
    description:
      "Mean-reversion trading signals on cointegrated equity pairs using rolling z-score entry/exit logic, validated with ADF stationarity tests and vectorized backtests.",
    techStack: ["Python", "NumPy", "Pandas", "Statsmodels"],
    impact: "Sharpe ratio · Max drawdown · Hit-rate metrics · ADF stationarity validation",
    githubUrl: "https://github.com/atharvahonkhambe",
    liveUrl: "https://github.com/atharvahonkhambe",
    videoUrl: "#",
    caseStudyUrl: "#",
  },
  {
    title: "Order Book Analysis & Liquidity Modeling",
    description:
      "High-frequency Level 2 order book parser that quantifies bid-ask spreads, real-time liquidity depth, order flow imbalance, and short-term price impact.",
    techStack: ["Python", "NumPy", "Pandas"],
    impact: "Real-time liquidity depth · OFI · Slippage risk under varying market conditions",
    githubUrl: "https://github.com/atharvahonkhambe",
    liveUrl: "https://github.com/atharvahonkhambe",
    videoUrl: "#",
    caseStudyUrl: "#",
  },
  {
    title: "Time-Series Forecasting & Regime Analysis",
    description:
      "Rolling-window regression framework that captures financial time-series dynamics under changing volatility regimes, with residual diagnostics for structural breaks.",
    techStack: ["Python", "NumPy", "Pandas", "Scikit-learn"],
    impact: "Regime shift detection · Structural break isolation · Residual stability diagnostics",
    githubUrl: "https://github.com/atharvahonkhambe",
    liveUrl: "https://github.com/atharvahonkhambe",
    videoUrl: "#",
    caseStudyUrl: "#",
  },
  {
    title: "Car Claim Insurance Data Analysis",
    description:
      "NLP-based statistical modeling on insurance claims using Scikit-learn and JAX, with PCA-based dimensionality reduction and deep learning classifiers.",
    techStack: ["Python", "PyTorch", "TensorFlow", "Scikit-learn", "JAX", "PCA", "Power BI"],
    impact: "NLP-driven claim classification · PCA dimensionality reduction · Deep learning models",
    githubUrl: "https://github.com/atharvahonkhambe",
    liveUrl: "https://github.com/atharvahonkhambe",
    videoUrl: "#",
    caseStudyUrl: "#",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "M.S. Computer Science",
    institution: "Illinois Institute of Technology, Chicago",
    duration: "Aug 2022 — May 2024",
    details: "GPA 3.40 / 4.0",
    coursework: [
      "Distributed Systems",
      "Machine Learning",
      "Data Engineering",
      "Statistical Modeling",
      "Cloud Computing",
      "Algorithms",
    ],
  },
  {
    degree: "B.E. Computer Engineering",
    institution: "Vishwakarma Institute of Information Technology, Pune",
    duration: "Aug 2017 — May 2021",
    coursework: [
      "Operating Systems",
      "Database Systems",
      "Computer Networks",
      "Software Engineering",
      "Data Structures & Algorithms",
    ],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: "Google Cloud Professional Cloud Architect",
    issuer: "Google Cloud",
    credentialUrl: "#",
    year: "2024",
  },
  {
    name: "AWS Certified Solutions Architect — Associate",
    issuer: "Amazon Web Services",
    credentialUrl: "#",
    year: "2023",
  },
  {
    name: "Deep Learning Specialization",
    issuer: "DeepLearning.AI",
    credentialUrl: "#",
    year: "2023",
  },
  {
    name: "TensorFlow Developer Certificate",
    issuer: "Google",
    credentialUrl: "#",
    year: "2023",
  },
  {
    name: "Kubernetes Certified Application Developer (CKAD)",
    issuer: "Cloud Native Computing Foundation",
    credentialUrl: "#",
    year: "2023",
  },
  {
    name: "NASA LSpace Program Certification",
    issuer: "NASA",
    credentialUrl: "#",
    year: "2024",
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Open Source",
    description:
      "Active contributor to LLM tooling and MLOps projects. Public repos span red-teaming harnesses, RAG pipelines, and quant finance utilities.",
    icon: GithubIcon,
    metric: "10+ public repos",
  },
  {
    title: "LeetCode",
    description:
      "Consistent competitive programmer focused on algorithms, data structures, and systems-level problem solving.",
    icon: Flame,
    metric: "300+ problems",
  },
  {
    title: "NASA LSpace Program",
    description:
      "Selected for the NASA-funded LSpace program contributing to LIGO/Virgo gravitational wave data pipelines.",
    icon: Star,
    metric: "NASA-funded",
  },
  {
    title: "Research & Engineering",
    description:
      "Built production ML systems spanning CNNs, transfer learning, multimodal RAG, and agentic workflows — shipping measurable impact across every role.",
    icon: Award,
    metric: "5+ shipped systems",
  },
];

export const STATS: { label: string; value: string }[] = [
  { label: "Years building software", value: "5+" },
  { label: "Production AI systems shipped", value: "5+" },
  { label: "Adversarial test cases / run", value: "10K+" },
  { label: "Recommendation lift at scale", value: "+15%" },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm an AI/ML Software Engineer who likes living at the seam between research and production — where LLM infrastructure, agentic systems, and distributed data pipelines have to actually serve traffic, stay reliable, and pass review. My most recent work has centered on GCP-hosted LLM inference platforms on Kubernetes, production RAG and agentic workflows in LangChain, and MLflow-based evaluation harnesses that keep model governance honest.",
  "Before that I built large-scale data pipelines in Python, Spark, Kafka, and Flink for real-time financial analytics, ran statistical signal extraction on NASA LIGO/Virgo time-series data, and shipped ML models with PyTorch and TensorFlow. I care about clean architecture, reproducible experimentation, and the boring engineering discipline — observability, CI/CD, RBAC, evaluation gates — that makes AI safe to deploy.",
  "I'm most interested in teams where ML engineering, backend systems, and cloud infrastructure meet: LLM serving, RAG at scale, agentic platforms, MLOps, and the data foundations underneath all of it.",
];
