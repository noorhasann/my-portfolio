export interface SkillGroup {
  category: string;
  items: { name: string; icon?: string }[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  location: string;
  role: string;
  company: string;
  summary: string;
  bullets: { lead: string; text: string; highlight?: string }[];
  tags: string[];
}

export interface ProjectItem {
  slug: string;
  index: string;
  year: string;
  kind: string;
  title: string;
  tagline: string;
  description: string;
  badge?: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  previewVariant: "assistant" | "flask" | "sentiment" | "housing";
  details: {
    overview: string;
    whatItDoes: string[];
    architecture: string[];
    slides: {
      title: string;
      caption: string;
    }[];
  };
}

export interface EducationItem {
  degree: string;
  institution: string;
  meta: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year?: string;
  highlight?: string;
}

export const PROFILE = {
  initials: "NH",
  firstName: "NOOR HASAN",
  lastName: "SHAIKH",
  fullName: "Noor Hasan Shaikh",
  handle: "noorhasann",
  location: "MUMBAI, INDIA",
  locationFull: "Mumbai, Maharashtra, India",
  roleTitle: "Aspiring Software / Backend Engineer",
  heroLeadPre: "Aspiring software & backend engineer building ",
  heroLeadBold: "AI systems and REST APIs",
  heroLeadPost: " that hold up in production.",
  email: "noorhasann2809@gmail.com",
  phone: "+91 84216 76413",
  githubUrl: "https://github.com/noorhasann",
  linkedinUrl: "https://www.linkedin.com/in/noorhasan123",
  avatar: "/pfp/noor.jpg",
  aboutLead:
    "I build backend APIs, AI assistants, and ML-powered web apps — from FastAPI & Flask services with auth and SQL/MongoDB to Gemini agents with persistent memory.",
  aboutParagraphs: [
    "I'm a final-year B.E. Computer Science & Engineering (AI & ML) student at Theem College of Engineering, University of Mumbai (Expected 2027), and recently completed a Python Development Internship at QSkill (SR India).",
    "I focus on writing clean, modular Python code backed by strong fundamentals in data structures, algorithms, relational databases, and AWS cloud foundations — shipping projects that solve real problems from scratch.",
  ],
  canvasSubtitle: "Backend & AI Engineer",
  languages: ["English", "Hindi", "Marathi"],
  contributionsTotal: 49,
};

export const SKILLS: SkillGroup[] = [
  {
    category: "Languages",
    items: [
      { name: "Python", icon: "python" },
      { name: "SQL", icon: "sql" },
      { name: "C", icon: "c" },
      { name: "JavaScript", icon: "js" },
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      { name: "FastAPI", icon: "fastapi" },
      { name: "Flask", icon: "flask" },
      { name: "REST APIs", icon: "api" },
      { name: "JWT / OAuth", icon: "lock" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "PostgreSQL", icon: "postgres" },
      { name: "MongoDB", icon: "mongo" },
      { name: "SQLite", icon: "sqlite" },
      { name: "Redis", icon: "redis" },
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      { name: "AWS (EC2, VPC, IAM)", icon: "aws" },
      { name: "Elastic Beanstalk", icon: "aws" },
      { name: "CloudFront", icon: "cloud" },
      { name: "Docker", icon: "docker" },
      { name: "Linux / Bash", icon: "terminal" },
      { name: "CI/CD", icon: "cicd" },
    ],
  },
  {
    category: "AI / ML & Data",
    items: [
      { name: "Gemini API" },
      { name: "TensorFlow" },
      { name: "PyTorch" },
      { name: "scikit-learn" },
      { name: "pandas" },
      { name: "NumPy" },
      { name: "TextBlob" },
    ],
  },
  {
    category: "Testing & Tools",
    items: [
      { name: "pytest", icon: "pytest" },
      { name: "Postman", icon: "postman" },
      { name: "Unit Testing", icon: "check" },
      { name: "Nginx / Gunicorn", icon: "server" },
      { name: "Chart.js", icon: "chart" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "qskill",
    period: "July – August 2026",
    location: "Virtual",
    role: "Python Development Intern",
    company: "QSkill (SR India)",
    summary:
      "Completed a 1-month virtual Python Development Internship, independently delivering assigned engineering tasks under mentor guidance.",
    bullets: [
      {
        lead: "Independent backend delivery:",
        text: "Worked independently on assigned Python engineering tasks under mentor review, turning specs into",
        highlight: "clean, modular production-ready code",
      },
      {
        lead: "AI & REST API builds:",
        text: "Built and shipped multiple Python projects spanning",
        highlight: "AI integration, backend logic, and REST APIs",
      },
      {
        lead: "Engineering workflow:",
        text: "Maintained structured Git/GitHub repositories, database integrations, and endpoint testing with",
        highlight: "Postman and pytest",
      },
    ],
    tags: ["Python", "FastAPI", "Flask", "REST APIs", "AI Integration", "Git"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "intelligent-ai-assistant",
    index: "01",
    year: "2026",
    kind: "AI System",
    title: "Intelligent AI Assistant",
    tagline: "Persistent conversation memory & real-time Google Search tool-calling",
    description:
      "Conversational AI assistant built with the Google Gemini API featuring persistent cross-turn conversation memory and live Google Search tool-calling inside a clean modular architecture.",
    badge: "Gemini API + Tool Calling",
    tags: ["Python", "Gemini API", "Tool Calling", "Memory"],
    githubUrl:
      "https://github.com/noorhasann/Intelligent-AI-Assistant-with-Persistent-Memory-Real-Time-Web-Search",
    previewVariant: "assistant",
    details: {
      overview:
        "Most quick LLM demos lose context the moment a session restarts or hallucinate on post-cutoff facts. This assistant pairs the Google Gemini API with a persistent memory layer and real-time Google Search tool-calling so answers stay grounded and context-aware.",
      whatItDoes: [
        "Maintains persistent conversation memory across user turns so follow-up questions keep full context.",
        "Executes real-time Google Search tool-calling whenever queries require live or current information.",
        "Separates memory storage, external tool adapters, and assistant orchestration into clean, maintainable Python modules.",
        "Handles structured prompt/context injection without tangling business logic with API transport.",
      ],
      architecture: [
        "Memory module serializes and reloads conversation history cleanly between runs.",
        "Tool-calling dispatcher inspects Gemini function/tool requests and injects live search snippets back into the reasoning loop.",
        "Modular separation of concerns makes adding new tools or swapping storage backends straightforward.",
      ],
      slides: [
        {
          title: "Live Web Search & Memory Loop",
          caption: "Query routing with persistent context recall and real-time Google Search grounding",
        },
        {
          title: "Modular Component Layout",
          caption: "Decoupled memory manager, search tool executor, and Gemini assistant core",
        },
        {
          title: "Grounded Conversational Output",
          caption: "Structured response stream combining recalled history with live search citations",
        },
      ],
    },
  },
  {
    slug: "flask-blog-engine",
    index: "02",
    year: "2026",
    kind: "Backend",
    title: "14 Days of Flask — Blog Engine",
    tagline: "Production-style blog engine with auth, sessions & relational SQL layer",
    description:
      "Culmination of a 14-day daily Flask engineering sprint: a production-style blog platform featuring user authentication, login/logout session handling, RESTful APIs, and modular deployment config.",
    badge: "14-Day Backend Sprint",
    tags: ["Python", "Flask", "SQL", "REST APIs"],
    githubUrl: "https://github.com/noorhasann/14-Days-of-Flask-Challenge",
    previewVariant: "flask",
    details: {
      overview:
        "Built across a 14-day daily Flask challenge, this project goes beyond tutorials to implement a production-structured blog engine with authentication, relational SQL persistence, and REST endpoints.",
      whatItDoes: [
        "Implements full user registration, login/logout session handling, and protected route guards.",
        "Models users, posts, and relationships in a structured relational SQL database layer.",
        "Exposes clean RESTful APIs alongside server-rendered templates using Flask blueprints.",
        "Includes scalable, modular package organization and production deployment configuration.",
      ],
      architecture: [
        "Blueprint-based modular architecture separating auth, posts, API routes, and database models.",
        "Session-backed authentication with hashed credentials and input validation.",
        "Environment-driven config ready for Gunicorn / Nginx production deployment.",
      ],
      slides: [
        {
          title: "Authenticated Feed & CRUD",
          caption: "Session-protected post authoring, editing, and relational SQL persistence",
        },
        {
          title: "RESTful API & Blueprint Structure",
          caption: "Scalable modular Flask app factory with clean route separation",
        },
        {
          title: "14-Day Daily Build Progression",
          caption: "From routing basics on Day 1 to production-ready blog engine on Day 14",
        },
      ],
    },
  },
  {
    slug: "ai-sentiment-analysis",
    index: "03",
    year: "2026",
    kind: "Full-Stack ML",
    title: "AI Sentiment Analysis Web App",
    tagline: "Live NLP text classification with glassmorphism UI & Chart.js telemetry",
    description:
      "Modern AI-powered sentiment analysis web app built with Flask, TextBlob, and Chart.js — classifying text in real time as positive, negative, or neutral with instant polarity scoring and visualizations.",
    tags: ["Python", "Flask", "TextBlob", "Chart.js"],
    githubUrl: "https://github.com/noorhasann/AI-Sentiment-Analysis-Web-App",
    previewVariant: "sentiment",
    details: {
      overview:
        "A responsive NLP web application that turns raw text input into immediate polarity and subjectivity insights, pairing a lightweight Flask + TextBlob inference backend with an interactive glassmorphism frontend.",
      whatItDoes: [
        "Classifies arbitrary user text in real time into Positive, Negative, or Neutral sentiment buckets.",
        "Computes exact polarity and subjectivity scores via TextBlob NLP pipelines.",
        "Renders instant visual breakdowns and sentiment distribution charts using Chart.js.",
        "Delivers a polished glassmorphism interface with animated star backdrop and smooth transitions.",
      ],
      architecture: [
        "Flask JSON API endpoint parses input text, runs TextBlob analysis, and returns structured score payloads.",
        "Vanilla JavaScript client updates DOM telemetry and Chart.js visualizations without page reloads.",
        "Clean error handling for empty or malformed text payloads.",
      ],
      slides: [
        {
          title: "Real-Time Sentiment Analyzer",
          caption: "Glassmorphism UI with instant Positive / Neutral / Negative classification",
        },
        {
          title: "Polarity & Chart.js Visualization",
          caption: "Live score breakdown and interactive visual feedback on every submission",
        },
        {
          title: "Flask Inference Endpoint",
          caption: "Low-latency JSON API powered by Python and TextBlob",
        },
      ],
    },
  },
  {
    slug: "house-price-prediction",
    index: "04",
    year: "2026",
    kind: "Machine Learning",
    title: "House Price Prediction",
    tagline: "End-to-end regression pipeline on structured housing datasets",
    description:
      "Supervised machine learning regression pipeline built with pandas and scikit-learn to preprocess structured housing features, train predictive models, and evaluate valuation accuracy.",
    tags: ["Python", "pandas", "scikit-learn", "Jupyter"],
    githubUrl: "https://github.com/noorhasann/house-price-prediction",
    previewVariant: "housing",
    details: {
      overview:
        "An end-to-end tabular ML workflow tackling residential price estimation through disciplined exploratory data analysis, feature engineering, and regression model evaluation.",
      whatItDoes: [
        "Cleans and preprocesses structured housing features (missing values, scaling, categorical encoding) with pandas & NumPy.",
        "Trains and compares scikit-learn regression estimators on train/test splits.",
        "Evaluates predictive accuracy using standard regression error metrics (MAE, RMSE, R²).",
        "Documents feature correlations and residual diagnostics cleanly in Jupyter Notebook.",
      ],
      architecture: [
        "Reproducible preprocessing pipeline preventing train/test data leakage.",
        "Structured feature matrix transformations using pandas and scikit-learn utilities.",
        "Clear visual comparison between predicted and actual housing prices.",
      ],
      slides: [
        {
          title: "Regression Model Evaluation",
          caption: "Actual vs. predicted price scatter and R² / RMSE accuracy metrics",
        },
        {
          title: "Feature Engineering Pipeline",
          caption: "Data cleaning, encoding, and correlation analysis with pandas",
        },
        {
          title: "Residual & Error Diagnostics",
          caption: "Model validation across price brackets in Jupyter Notebook",
        },
      ],
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.E., Computer Science & Engineering (AI & ML)",
    institution: "Theem College of Engineering, University of Mumbai",
    meta: "Expected 2027 · Final Year",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Boisar Military School & Jr. College",
    meta: "2021 · 83%",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "MongoDB Overview: Core Concepts and Architecture",
    issuer: "MongoDB",
    year: "2026",
    highlight: "Credly Badge",
  },
  {
    title: "AWS Academy Graduate – Cloud Foundations",
    issuer: "AWS Academy",
    highlight: "Cloud Foundations",
  },
  {
    title: "Python Assessment",
    issuer: "LearnTube.ai",
  },
  {
    title: "Celonis Foundations",
    issuer: "Celonis",
  },
  {
    title: "AI Tools Workshop",
    issuer: "Be10x",
  },
  {
    title: "Office Automation Certification",
    issuer: "Certified",
  },
];

/**
 * Deterministic 53-week x 7-day GitHub contribution matrix matching Noor's
 * GitHub profile screenshot (49 contributions in the last year, concentrated in
 * Jul–Aug 2026).
 */
export function buildContributionMatrix(): {
  weeks: { level: 0 | 1 | 2 | 3 | 4; count: number; dateLabel: string }[][];
  total: number;
} {
  // 53 columns (Dec 2025 -> Dec 2026), 7 rows (Sun=0 .. Sat=6)
  // Week indices ~30..36 correspond to Jul–Aug 2026 where the screenshot shows activity
  const pattern: Record<string, [number, 1 | 2 | 3 | 4]> = {
    "31-4": [2, 2],
    "32-3": [1, 1],
    "33-5": [1, 1],
    "33-6": [3, 3],
    "34-1": [2, 2],
    "34-2": [4, 4],
    "34-3": [2, 2],
    "34-4": [3, 3],
    "34-5": [1, 1],
    "34-6": [2, 2],
    "35-0": [3, 3],
    "35-1": [1, 1],
    "35-2": [2, 2],
    "35-3": [5, 4],
    "35-4": [2, 2],
    "35-6": [4, 3],
    "36-2": [3, 3],
    "36-4": [2, 2],
    "37-1": [2, 2],
    "37-4": [3, 3],
    "38-3": [1, 1],
    "40-2": [1, 1],
  };

  const months = [
    "Dec",
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
  ];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  let total = 0;
  const weeks: { level: 0 | 1 | 2 | 3 | 4; count: number; dateLabel: string }[][] = [];

  for (let w = 0; w < 53; w++) {
    const col: { level: 0 | 1 | 2 | 3 | 4; count: number; dateLabel: string }[] = [];
    const monthIdx = Math.min(11, Math.floor((w / 53) * 12));
    for (let d = 0; d < 7; d++) {
      const hit = pattern[`${w}-${d}`];
      const count = hit ? hit[0] : 0;
      const level = hit ? hit[1] : 0;
      total += count;
      col.push({
        level,
        count,
        dateLabel: `${dayNames[d]}, ${months[monthIdx]}`,
      });
    }
    weeks.push(col);
  }

  return { weeks, total };
}
