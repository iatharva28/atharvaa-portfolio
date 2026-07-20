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
  role: "Software Engineer",
  focus: "Distributed Systems · Backend · ML Infrastructure · Quantitative Systems",
  email: "atharvahonkhambe@gmail.com",
  phone: "+91 72192 08748",
  location: "Pune, India · Open to Global Opportunities | Willing to Relocate",
  github: "https://github.com/iatharva28",
  linkedin: "https://www.linkedin.com/in/atharva28/",
  leetcode: "https://leetcode.com/u/iatharva28",
  resumeUrl: "/resume.pdf",
  resumeFilename: "Atharva_Honkhambe_Resume.pdf",
  bio: "Software Engineer building production systems across backend, distributed data, ML infrastructure, and quantitative finance — from Kubernetes-hosted services and Spark/Flink pipelines to LLM inference platforms and options pricing engines.",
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
  { label: "GitHub", href: "https://github.com/iatharva28", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/atharva28/", icon: Linkedin },
  { label: "Email", href: "mailto:atharvahonkhambe@gmail.com", icon: Mail },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Python", "C++", "Java", "TypeScript", "Go", "SQL", "Bash"],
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
    title: "Data & Distributed Systems",
    icon: LineChart,
    skills: ["Spark", "Kafka", "Flink", "Airflow", "Distributed Computing"],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["PostgreSQL", "Redis", "MongoDB", "SQL", "NoSQL", "Vector DBs"],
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
    title: "Quant & Statistical Methods",
    icon: LineChart,
    skills: [
      "Statistical Modeling",
      "Hypothesis Testing",
      "Monte Carlo Simulation",
      "Time-Series Analysis",
      "Options Pricing",
      "Statistical Arbitrage",
      "Order Book Analysis",
    ],
  },
  {
    title: "ML & Data Tooling",
    icon: Brain,
    skills: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "SciPy",
      "Statsmodels",
    ],
  },
  {
    title: "LLM Tooling",
    icon: Cpu,
    skills: ["LangChain", "RAG", "Vector Search", "MLflow", "Model Evaluation"],
  },
  {
    title: "Frontend",
    icon: Layers,
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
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
    technologies: ["Python", "GCP", "Kubernetes", "Spark", "Kafka", "Docker", "OAuth2", "MLflow", "LangChain"],
    achievements: [
      "Architected GCP inference platforms on Kubernetes — low-latency, enterprise-scale model serving.",
      "Shipped production RAG and agentic workflows with LangChain, Spark, Kafka, and vector retrieval.",
      "Built secure microservices with OAuth2 + RBAC, containerized via Docker, deployed via CI/CD.",
      "Delivered MLflow evaluation frameworks and Power BI reporting for model governance.",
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
      "Built fault-tolerant ETL pipelines for LIGO/Virgo time-series datasets.",
      "Applied statistical signal extraction to noisy, high-frequency scientific data.",
      "Benchmarked pipeline loads under high-frequency data constraints.",
    ],
    metrics: [{ label: "System throughput", value: "+60%" }],
  },
  {
    company: "Atharva Agro",
    role: "Founding Software Engineer",
    duration: "May 2019 — Aug 2022",
    location: "Barshi, Maharashtra, India",
    technologies: ["Python", "SQL", "Spark", "Flink", "PyTorch", "Keras", "Power BI", "CI/CD"],
    achievements: [
      "Architected real-time financial analytics pipelines in Python, SQL, Spark, and Flink.",
      "Deployed ML models in PyTorch, Keras, Random Forests, and SVMs to improve prediction reliability.",
      "Built Power BI dashboards and automated CI/CD validation to cut manual reporting effort.",
      "Advised leadership by translating quantitative analysis into business strategy.",
    ],
  },
  {
    company: "Vishwakarma Institute of Information Technology",
    role: "Machine Learning Engineer Intern",
    duration: "Jan 2022 — May 2022",
    location: "Pune, India",
    technologies: ["Python", "PyTorch", "CNNs", "Transfer Learning", "C++"],
    achievements: [
      "Built plant disease detection model with CNNs and transfer learning.",
      "Optimized model serving path in C++ to cut inference latency by 30%.",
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
      "Built backend services for AR/VR warehouse systems in Python and Java.",
      "Reduced latency by optimizing SQL queries and Flask services.",
    ],
    metrics: [{ label: "Operational efficiency", value: "+55%" }],
  },
];

export const FEATURED_PROJECT: FeaturedProject = {
  title: "Options Pricing & Greeks Calculator",
  tagline:
    "Quantitative pricing engine implementing Black-Scholes, Binomial Tree, and Monte Carlo models for European options, with full Greeks and volatility surface analysis.",
  problem:
    "Pricing European options across multiple model families — while keeping Greeks consistent and volatility surfaces tractable — requires a unified numerical framework rather than scattered scripts.",
  architecture:
    "Vectorized NumPy/SciPy core with three pricing engines (Black-Scholes closed form, Binomial Tree lattice, Monte Carlo simulation) behind a shared interface. Greeks derived analytically where closed forms exist, numerically otherwise. Volatility surface built from market strikes and maturities.",
  solution:
    "Built a unified pricing framework that produces consistent prices and Greeks across all three models, with a volatility surface module for visualizing term structure and skew. The same option can be priced across models side-by-side to validate implementation correctness.",
  technologies: ["Python", "NumPy", "SciPy", "Matplotlib", "Pandas"],
  impact: [
    "3 pricing engines — Black-Scholes, Binomial Tree, Monte Carlo — behind one interface",
    "Full Greeks (Delta, Gamma, Vega, Theta, Rho) computed analytically and numerically",
    "Volatility surface visualization across strikes and maturities",
    "Side-by-side model comparison for implementation validation",
  ],
};

export const PROJECTS: Project[] = [
  {
    title: "Statistical Arbitrage Signal Exploration",
    description:
      "Mean-reversion signals on cointegrated equity pairs, validated with ADF stationarity tests and vectorized backtests.",
    techStack: ["Python", "NumPy", "Pandas", "Statsmodels"],
    impact: "Sharpe ratio · Max drawdown · Hit-rate · ADF stationarity validation",
    githubUrl: "https://github.com/iatharva28",
    liveUrl: "https://github.com/iatharva28",
    videoUrl: "#",
    caseStudyUrl: "#",
  },
  {
    title: "Order Book Analysis & Liquidity Modeling",
    description:
      "Level 2 order book parser quantifying spreads, liquidity depth, order flow imbalance, and price impact.",
    techStack: ["Python", "NumPy", "Pandas"],
    impact: "Real-time liquidity depth · OFI · Slippage risk modeling",
    githubUrl: "https://github.com/iatharva28",
    liveUrl: "https://github.com/iatharva28",
    videoUrl: "#",
    caseStudyUrl: "#",
  },
  {
    title: "Time-Series Forecasting & Regime Analysis",
    description:
      "Rolling-window regression on financial time-series, with residual diagnostics for structural breaks and regime shifts.",
    techStack: ["Python", "NumPy", "Pandas", "Scikit-learn"],
    impact: "Regime shift detection · Structural break isolation · Residual diagnostics",
    githubUrl: "https://github.com/iatharva28",
    liveUrl: "https://github.com/iatharva28",
    videoUrl: "#",
    caseStudyUrl: "#",
  },
  {
    title: "AgriIntel — Multimodal Crop Intelligence Platform",
    description:
      "Multimodal RAG with Claude Vision and a GCP forecasting agent diagnosing 40+ crop diseases.",
    techStack: ["Python", "Claude Vision API", "Multimodal RAG", "GCP Pub/Sub"],
    impact: "94% diagnosis accuracy across 40+ diseases · +31% yield prediction accuracy",
    githubUrl: "https://github.com/iatharva28",
    liveUrl: "https://github.com/iatharva28",
    videoUrl: "#",
    caseStudyUrl: "#",
  },
  {
    title: "Car Claim Insurance Data Analysis",
    description:
      "NLP-driven claim classification with PCA dimensionality reduction and deep learning models.",
    techStack: ["Python", "PyTorch", "TensorFlow", "Scikit-learn", "JAX", "PCA", "Power BI"],
    impact: "NLP claim classification · PCA reduction · Deep learning classifiers",
    githubUrl: "https://github.com/iatharva28",
    liveUrl: "https://github.com/iatharva28",
    videoUrl: "#",
    caseStudyUrl: "#",
  },
  {
    title: "LLMOps Red-Teaming & Safety Evaluation Framework",
    description:
      "Automated red-teaming platform generating 10K+ adversarial cases per run, with an MLflow dashboard gating LLM deployments on safety regressions in CI/CD.",
    techStack: ["Python", "Claude API", "MLflow", "FastAPI", "Docker", "GitHub Actions"],
    impact: "10K+ test cases/run · 94% violations caught pre-prod · −78% rollbacks",
    githubUrl: "https://github.com/iatharva28",
    liveUrl: "https://github.com/iatharva28",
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
      "Contributor to LLM tooling and MLOps projects — red-teaming harnesses, RAG pipelines, quant finance utilities.",
    icon: GithubIcon,
    metric: "10+ public repos",
  },
  {
    title: "LeetCode",
    description:
      "Competitive programmer focused on algorithms, data structures, and systems-level problem solving.",
    icon: Flame,
    metric: "300+ problems",
  },
  {
    title: "NASA LSpace Program",
    description:
      "Selected for the NASA-funded program building LIGO/Virgo gravitational wave data pipelines.",
    icon: Star,
    metric: "NASA-funded",
  },
  {
    title: "Research & Engineering",
    description:
      "Shipped production ML systems across CNNs, transfer learning, multimodal RAG, and agentic workflows.",
    icon: Award,
    metric: "5+ shipped systems",
  },
];

export const STATS: { label: string; value: string }[] = [
  { label: "Years building software", value: "3+" },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "Software Engineer with 3+ years building production backend, distributed data, and ML infrastructure systems. Recent work: GCP-hosted services on Kubernetes, real-time pipelines in Spark, Kafka, and Flink, and ML inference platforms serving enterprise workloads at low latency.",
  "Earlier I built real-time financial analytics pipelines, ran statistical signal extraction on NASA LIGO/Virgo time-series data, and shipped quantitative tooling — options pricing, statistical arbitrage, and order book analysis. I care about clean architecture, reproducible experimentation, and the engineering discipline — observability, CI/CD, RBAC, evaluation gates — that makes systems safe to deploy at scale.",
];
