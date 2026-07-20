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
  github: "https://github.com/iatharva28",
  linkedin: "https://www.linkedin.com/in/atharva28/",
  leetcode: "https://leetcode.com/u/iatharva28",
  resumeUrl: "/resume.pdf",
  resumeFilename: "Atharva_Honkhambe_Resume.pdf",
  bio: "AI/ML Software Engineer building production LLM infrastructure, agentic systems, and RAG at scale — from Kubernetes-hosted inference to red-teaming harnesses that catch policy failures before production.",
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
      "Architected GCP LLM inference platforms on Kubernetes — low-latency, enterprise-scale model serving.",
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
    location: "Pune, India",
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
  title: "LLMOps Red-Teaming & Safety Evaluation Framework",
  tagline:
    "Automated red-teaming platform that generates adversarial test cases and gates LLM deployments on safety regressions in CI/CD.",
  problem:
    "Production LLMs need a systematic way to surface policy violations and jailbreaks before users do — not after the incident report.",
  architecture:
    "FastAPI orchestrator drives Claude API adversarial generation via Constitutional AI across 8 safety dimensions. Results land in MLflow as a safety dashboard; Docker + GitHub Actions gate every deployment on safety regressions.",
  solution:
    "Automated platform producing 10K+ adversarial cases per run, with an MLflow dashboard that flags violations pre-production. Wired as a deployment gate, it cut rollbacks by 78%.",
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
      "Multimodal RAG with Claude Vision and a GCP forecasting agent diagnosing 40+ crop diseases.",
    techStack: ["Python", "Claude Vision API", "Multimodal RAG", "GCP Pub/Sub"],
    impact: "94% diagnosis accuracy across 40+ diseases · +31% yield prediction accuracy",
    githubUrl: "https://github.com/iatharva28",
    liveUrl: "https://github.com/iatharva28",
    videoUrl: "#",
    caseStudyUrl: "#",
  },
  {
    title: "Options Pricing & Greeks Calculator",
    description:
      "Black-Scholes, Binomial Tree, and Monte Carlo pricing for European options, with full Greeks and volatility surface analysis.",
    techStack: ["Python", "NumPy", "SciPy"],
    impact: "Black-Scholes · Binomial · Monte Carlo · Full Greeks · Volatility surface",
    githubUrl: "https://github.com/iatharva28",
    liveUrl: "https://github.com/iatharva28",
    videoUrl: "#",
    caseStudyUrl: "#",
  },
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
  { label: "Years building software", value: "5+" },
  { label: "Production AI systems shipped", value: "5+" },
  { label: "Adversarial test cases / run", value: "10K+" },
  { label: "Recommendation lift at scale", value: "+15%" },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "AI/ML Software Engineer at the seam between research and production. Recent work: GCP-hosted LLM inference on Kubernetes, production RAG and agentic workflows in LangChain, and MLflow evaluation harnesses that keep model governance honest.",
  "Previously built large-scale data pipelines in Spark, Kafka, and Flink for real-time financial analytics, ran statistical signal extraction on NASA LIGO/Virgo data, and shipped ML models in PyTorch and TensorFlow. I care about clean architecture, reproducible experimentation, and the engineering discipline — observability, CI/CD, RBAC, evaluation gates — that makes AI safe to deploy.",
];
