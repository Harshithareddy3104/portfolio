export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: "Full-Stack" | "Frontend" | "AI / Deep Learning";
  accent: "cyan" | "violet" | "emerald";
  techStack: string[];
  summary: string;
  highlights: string[];
  architecture: {
    layer: string;
    detail: string;
  }[];
  liveUrl: string;
  githubUrl: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  accent: string;
  items: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  score: string;
  highlight: string;
}

export interface CertificationItem {
  title: string;
  focus: string;
  badge: string;
}

export const PROFILE = {
  name: "Mittapalli Harshitha",
  shortName: "Harshitha",
  initials: "MH",
  role: "Python Full-Stack Developer",
  tagline:
    "Engineering full-stack web applications and Deep Learning pipelines with Python, Django, React, TypeScript & NLP.",
  location: "Hyderabad, India",
  phone: "+91 9346220032",
  email: "harshithareddy.mittapally@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/harshitha-mittapally-2bb516325/",
  githubUrl: "https://github.com/Harshithareddy3104",
  resumeUrl: "/resume/Mittapalli-Harshitha-Resume.pdf",
  fraudDetectionRepoUrl:
    "https://github.com/Harshithareddy3104/bank-fraud-detection-flask",
  portraitSrc: "/images/harshitha-portrait.jpg",
  roundPortraitSrc: "/images/harshitha-round.png",
  summary:
    "Python Full-Stack Developer with hands-on experience in Python, Django, React, JavaScript, HTML, CSS, and SQL, gained through structured, project-based training at Nxtwave Intensive. Built projects involving full-stack web development, Machine Learning, Fraud Detection, and Sentiment Analysis. Skilled in developing responsive user interfaces, integrating backend functionality, and solving real-world problems. Proficient in Git, GitHub, and modern development tools. Seeking a Python Full-Stack Developer role.",
  focusAreas: [
    "Full-Stack Web Development",
    "Machine Learning & Deep Learning",
    "Fraud Detection & Sentiment Analysis",
    "RESTful APIs & Responsive UI",
  ],
};

export const HERO_METRICS = [
  { label: "B.Tech AI & ML", value: "7.79", suffix: "CGPA" },
  { label: "Core Stack", value: "Python", suffix: "Django + React" },
  { label: "Training", value: "Nxtwave", suffix: "CCBP 4.0 Intensive" },
  { label: "Location", value: "Hyderabad", suffix: "India" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    label: "Languages",
    accent: "cyan",
    items: ["Python", "Java"],
  },
  {
    id: "frontend",
    label: "Frontend",
    accent: "violet",
    items: ["HTML", "CSS", "JavaScript", "React.js", "TypeScript"],
  },
  {
    id: "backend",
    label: "Backend",
    accent: "emerald",
    items: ["Django", "REST API"],
  },
  {
    id: "aiml",
    label: "AI / ML",
    accent: "cyan",
    items: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "LSTM",
      "GRU",
      "Prompt Engineering",
    ],
  },
  {
    id: "database",
    label: "Database",
    accent: "violet",
    items: ["MySQL", "SQLite"],
  },
  {
    id: "tools",
    label: "Tools",
    accent: "emerald",
    items: ["Git", "GitHub", "VS Code", "Power BI", "MS Excel", "MS Word"],
  },
];

export const SOFT_SKILLS = [
  "Problem Solving",
  "Quick Learner",
  "Teamwork",
  "Communication",
  "Analytical Thinking",
  "Adaptability",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "expense-tracker",
    slug: "expense-tracker",
    title: "Expense Tracker",
    subtitle: "Personal Finance Management",
    category: "Full-Stack",
    accent: "cyan",
    techStack: ["Python", "Django", "HTML", "CSS", "JavaScript", "SQLite"],
    summary:
      "A full-stack personal finance web application engineered with Django and SQLite to help users record daily expenses, monitor spending patterns, and maintain organized financial records.",
    highlights: [
      "Developed a web-based application to help users manage and monitor daily expenses.",
      "Implemented features to record expenses, track spending, and maintain financial records.",
      "Designed a simple and organized interface to help users understand spending habits and manage finances effectively.",
    ],
    architecture: [
      {
        layer: "Presentation Layer",
        detail: "Responsive HTML, CSS, and interactive JavaScript expense ledger & category views.",
      },
      {
        layer: "Django Backend",
        detail: "Structured Django views, form validation, and server-side business logic.",
      },
      {
        layer: "SQLite Persistence",
        detail: "Relational financial record storage with fast chronological queries and totals.",
      },
    ],
    liveUrl: "#projects",
    githubUrl: "https://github.com/Harshithareddy3104/expense-tracker",
  },
  {
    id: "movie-search",
    slug: "movie-search",
    title: "Movie Search Application",
    subtitle: "TMDB Discovery SPA",
    category: "Frontend",
    accent: "violet",
    techStack: ["React", "TypeScript", "TMDB API"],
    summary:
      "A scalable, type-safe React & TypeScript single-page application integrated with the TMDB API for real-time movie discovery, multi-criteria sorting, pagination, and rating filters.",
    highlights: [
      "Developed a responsive single-page application for searching and discovering movies using TMDB API integration.",
      "Implemented movie search, pagination, sorting by release date and rating, and rating-based filtering.",
      "Built reusable React components with TypeScript, following scalable architecture and modern frontend development practices.",
    ],
    architecture: [
      {
        layer: "Component Architecture",
        detail: "Modular, strongly-typed React + TypeScript UI components for cards, filters, and paginator.",
      },
      {
        layer: "API Integration",
        detail: "Asynchronous TMDB REST API client handling search queries, pages, and sort parameters.",
      },
      {
        layer: "Interactive Controls",
        detail: "Instant rating threshold filtering and release-date / rating sorting without page reloads.",
      },
    ],
    liveUrl: "#projects",
    githubUrl: "https://github.com/Harshithareddy3104/movie-search-app",
  },
  {
    id: "hotel-sentiment",
    slug: "hotel-sentiment",
    title: "Hotel Review Sentiment Analysis",
    subtitle: "Deep Learning NLP Pipeline",
    category: "AI / Deep Learning",
    accent: "emerald",
    techStack: ["Python", "NLP", "LSTM", "GRU", "Django"],
    summary:
      "An end-to-end Deep Learning NLP application powered by LSTM and GRU recurrent neural architectures, deployed with Django to classify customer hotel review sentiment for actionable business insights.",
    highlights: [
      "Built a Deep Learning model to analyze customer sentiment from hotel reviews.",
      "Used LSTM and GRU to improve prediction accuracy for business decision-making.",
      "Handled the end-to-end workflow, including data cleaning, model training, and deployment.",
    ],
    architecture: [
      {
        layer: "NLP Preprocessing",
        detail: "Text cleaning, tokenization, stop-word normalization, and sequence padding pipeline.",
      },
      {
        layer: "LSTM + GRU Core",
        detail: "Recurrent neural sequence modeling capturing long-range contextual sentiment cues.",
      },
      {
        layer: "Django Inference",
        detail: "Web deployment serving real-time customer review polarity predictions.",
      },
    ],
    liveUrl: "#projects",
    githubUrl:
      "https://github.com/Harshithareddy3104/Hotel-Review-Analysis-Using-Deep-Learning",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: "2026 – 2027",
    degree: "Nxtwave Intensive – Python Full-Stack Program",
    institution: "Nxtwave, Hyderabad",
    score: "Full-Stack Specialization",
    highlight:
      "Structured, project-based intensive training covering Python, Django, React, JavaScript, SQL, and modern software engineering workflows.",
  },
  {
    period: "2022 – 2026",
    degree: "B.Tech – Artificial Intelligence and Machine Learning",
    institution: "Malla Reddy Institute of Technology and Science",
    score: "CGPA: 7.79",
    highlight:
      "Undergraduate specialization in AI & Machine Learning, Deep Learning, NLP, Fraud Detection, and software foundations.",
  },
  {
    period: "2020 – 2022",
    degree: "Intermediate (12th), MPC, CBSE",
    institution: "Alphores Junior College",
    score: "72%",
    highlight:
      "Mathematics, Physics, and Chemistry track building strong analytical and quantitative problem-solving fundamentals.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Python Programming for Artificial Intelligence",
    focus: "AI & Python Foundations",
    badge: "AI / Python",
  },
  {
    title: "Full Stack Web Development Hybrid Training Program",
    focus: "Frontend & Backend Engineering",
    badge: "Full-Stack",
  },
  {
    title: "CCBP 4.0 Intensive",
    focus: "Nxtwave Industry-Ready Track",
    badge: "CCBP 4.0",
  },
];
