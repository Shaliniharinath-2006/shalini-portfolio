export interface SocialConfig {
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  githubConfigured: boolean;
  linkedinConfigured: boolean;
}

export interface StatItem {
  id: string;
  value: string;
  numericTarget: number;
  suffix: string;
  decimals: number;
  padZero?: boolean;
  label: string;
  sublabel: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  focus: string;
}

export type SkillCategory =
  | 'AI / ML'
  | 'Frameworks'
  | 'Languages'
  | 'Infrastructure & DB'
  | 'Core Engineering';

export interface SkillBubbleItem {
  id: string;
  name: string;
  category: SkillCategory;
  description: string;
  relatedIds: string[];
  variant: 'navy' | 'pale' | 'royal' | 'white';
  size: 'lg' | 'md' | 'sm';
  /** Desktop layout percentages inside bubble stage */
  x: number;
  y: number;
  depth: number;
  floatVariant: 'slow' | 'alt';
  delay: number;
}

export interface ArchitectureNode {
  stage: string;
  title: string;
  detail: string;
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  shortTitle: string;
  fullTitle: string;
  category: string;
  description: string;
  technologies: string[];
  imageUrl?: string;
  visualType: 'deepsync' | 'data-analyst' | 'policypilot' | 'alertrix' | 'linguaguard';
  githubUrl: string;
  liveDemoUrl?: string;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  mainFeatures: string[];
  architecture: ArchitectureNode[];
  contribution: string;
  galleryCaption: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  domain: string;
  responsibilities: string[];
}

export interface AchievementItem {
  id: string;
  event: string;
  placement: string;
  detail: string;
  year: string;
  emblem: 'first' | 'runner';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  group: 'Cisco' | 'NPTEL' | 'IBM & Cloud' | 'Core Programming';
}

export const PORTFOLIO_ASSETS = {
  heroPortrait:
    '/assets/aistudio/Gemini_Generated_Image_7y2xm47y2xm47y2x-ezremove_ce0014a8.png',
  aboutPortrait:
    '/assets/aistudio/Gemini_Generated_Image_qtszvnqtszvnqtsz-ezremove_a87ec219.png',
  deepsyncVisual: '/src/assets/images/project_deepsync_ocean_1796815537103.jpg',
  dataAnalystVisual: '/src/assets/images/project_data_analyst_1796815538138.jpg',
  policyPilotVisual: '/src/assets/images/project_policypilot_agents_1796815539108.jpg',
  alertrixVisual: '/src/assets/images/project_alertrix_env_1796815539183.jpg',
};

/**
 * Centralized, configurable profile & social links.
 * Update githubUrl / linkedinUrl and individual project repository URLs when publishing.
 */
export const PROFILE_CONFIG = {
  brand: 'SHALINI H.',
  fullName: 'Shalini H',
  greeting: "HI, I'M SHALINI.",
  headline:
    'I build intelligent systems that turn complex ideas into meaningful experiences.',
  identities: ['Software Engineer', 'AI/ML Developer', 'Agentic AI Enthusiast'],
  supportingCopy:
    'Passionate about engineering intelligent applications, building AI-powered solutions, and transforming ideas into impactful digital experiences.',
  availabilityText: 'Open to AI/ML & Software Engineering Opportunities',
  social: {
    email: 'shaliniharinath4@gmail.com',
    githubUrl: 'https://github.com/Shaliniharinath-2006',
    linkedinUrl: 'https://www.linkedin.com/in/shalini-h-74b269290/',
    githubConfigured: true,
    linkedinConfigured: true,
  } as SocialConfig,
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export const ABOUT_CONTENT = {
  headingPrefix: 'Curious',
  headingMid: 'by nature. Engineer by',
  headingAccent: 'passion.',
  paragraphs: [
    'I am a Computer Science and Business Systems undergraduate with a strong foundation in software engineering, AI/ML, NLP, and agentic systems.',
    'I enjoy transforming complex problems into practical intelligent solutions. From building RAG pipelines and multi-agent applications to interactive data platforms, I continuously explore how technology can create meaningful real-world impact.',
    'I believe in learning by building, experimenting with new technologies, and creating solutions that combine intelligent systems with thoughtful engineering.',
  ],
  journeyPillars: [
    {
      index: '01',
      title: 'Engineering Foundations',
      detail: 'CSBS undergraduate grounding in algorithms, system design, and reliable full-stack architecture.',
    },
    {
      index: '02',
      title: 'Applied AI & Retrieval',
      detail: 'Designing context-grounded RAG workflows, vector search pipelines, and structured LLM evaluations.',
    },
    {
      index: '03',
      title: 'Agentic & Interactive Systems',
      detail: 'Orchestrating multi-agent graphs and pairing machine intelligence with expressive visual interfaces.',
    },
  ],
};

export const STATS_ITEMS: StatItem[] = [
  {
    id: 'cgpa',
    value: '9.34/10',
    numericTarget: 9.34,
    suffix: '/10',
    decimals: 2,
    label: 'Academic CGPA',
    sublabel: 'B.Tech in CSBS · Sri Sairam Engineering College',
  },
  {
    id: 'internships',
    value: '02',
    numericTarget: 2,
    suffix: '',
    decimals: 0,
    padZero: true,
    label: 'Internship experiences',
    sublabel: 'Machine Learning & Full-Stack Web Engineering',
  },
  {
    id: 'projects',
    value: '05',
    numericTarget: 5,
    suffix: '',
    decimals: 0,
    padZero: true,
    label: 'Featured projects',
    sublabel: '3D Ocean Data, Analytics, Multi-Agent RAG & NLP',
  },
  {
    id: 'hackathon',
    value: '01',
    numericTarget: 1,
    suffix: '',
    decimals: 0,
    padZero: true,
    label: 'IBM Hackathon First Place',
    sublabel: 'Hypernova 2025 · AI for Sustainability',
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech — Computer Science and Business Systems',
    institution: 'Sri Sairam Engineering College',
    period: '2023–2027',
    scoreLabel: 'CGPA',
    scoreValue: '9.34/10',
    focus:
      'Interdisciplinary curriculum uniting software engineering, machine learning, databases, and systems thinking.',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Education',
    institution: 'Jaya Matric Higher Secondary School',
    period: '2022–2023',
    scoreLabel: 'CGPA',
    scoreValue: '9.0/10',
    focus:
      'Strong academic foundation in mathematics, analytical reasoning, and core computer science principles.',
  },
];

export const SKILL_CATEGORIES: Array<'All' | SkillCategory> = [
  'All',
  'AI / ML',
  'Frameworks',
  'Languages',
  'Infrastructure & DB',
  'Core Engineering',
];

export const SKILL_BUBBLES: SkillBubbleItem[] = [
  // Row 1 — AI / ML Core & Languages
  {
    id: 'agentic-ai',
    name: 'Agentic AI',
    category: 'AI / ML',
    description: 'Designing autonomous multi-agent workflows capable of tool use, stateful orchestration, and structured reasoning.',
    relatedIds: ['langgraph', 'langchain', 'rag', 'guardrails', 'python'],
    variant: 'navy',
    size: 'lg',
    x: 17,
    y: 18,
    depth: 1.1,
    floatVariant: 'slow',
    delay: 0,
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Languages',
    description: 'Primary engineering language for machine learning models, RAG pipelines, data processing, and FastAPI services.',
    relatedIds: ['fastapi', 'pandas', 'numpy', 'scikit-learn', 'langchain'],
    variant: 'royal',
    size: 'lg',
    x: 34,
    y: 16,
    depth: 1.3,
    floatVariant: 'alt',
    delay: 0.4,
  },
  {
    id: 'rag',
    name: 'RAG',
    category: 'AI / ML',
    description: 'Building end-to-end Retrieval-Augmented Generation pipelines for accurate, context-grounded document responses.',
    relatedIds: ['qdrant', 'vector-db', 'langchain', 'llm-evals', 'guardrails'],
    variant: 'pale',
    size: 'lg',
    x: 50,
    y: 17,
    depth: 0.9,
    floatVariant: 'slow',
    delay: 0.8,
  },
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    category: 'AI / ML',
    description: 'Applying supervised and analytical learning models for prediction, anomaly detection, and decision support.',
    relatedIds: ['deep-learning', 'scikit-learn', 'pandas', 'numpy', 'python'],
    variant: 'navy',
    size: 'lg',
    x: 68,
    y: 16,
    depth: 1.2,
    floatVariant: 'alt',
    delay: 0.2,
  },
  {
    id: 'nlp',
    name: 'NLP',
    category: 'AI / ML',
    description: 'Natural language processing for multilingual translation, semantic indexing, clause retrieval, and conversational systems.',
    relatedIds: ['rag', 'deep-learning', 'langchain', 'python'],
    variant: 'white',
    size: 'md',
    x: 84,
    y: 19,
    depth: 0.8,
    floatVariant: 'slow',
    delay: 1.1,
  },

  // Row 2 — Frameworks & Deep Learning
  {
    id: 'langgraph',
    name: 'LangGraph',
    category: 'Frameworks',
    description: 'Graph-based state orchestration for cyclic multi-agent workflows, routing, and deterministic tool execution.',
    relatedIds: ['agentic-ai', 'langchain', 'python', 'fastapi'],
    variant: 'pale',
    size: 'lg',
    x: 10,
    y: 41,
    depth: 1.0,
    floatVariant: 'alt',
    delay: 0.6,
  },
  {
    id: 'langchain',
    name: 'LangChain',
    category: 'Frameworks',
    description: 'Composable retrieval chains, prompt pipelines, and vector database integrations for LLM applications.',
    relatedIds: ['langgraph', 'rag', 'qdrant', 'python'],
    variant: 'white',
    size: 'md',
    x: 24,
    y: 39,
    depth: 1.25,
    floatVariant: 'slow',
    delay: 1.3,
  },
  {
    id: 'deep-learning',
    name: 'Deep Learning',
    category: 'AI / ML',
    description: 'Neural architectures and representation learning powering modern language and analytical intelligence.',
    relatedIds: ['machine-learning', 'nlp', 'python', 'numpy'],
    variant: 'navy',
    size: 'md',
    x: 38,
    y: 40,
    depth: 0.85,
    floatVariant: 'alt',
    delay: 0.3,
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'Frameworks',
    description: 'High-performance asynchronous Python backend APIs serving ML inference, RAG pipelines, and agent services.',
    relatedIds: ['python', 'rest-apis', 'docker', 'backend-dev'],
    variant: 'royal',
    size: 'md',
    x: 53,
    y: 39,
    depth: 1.15,
    floatVariant: 'slow',
    delay: 0.9,
  },
  {
    id: 'qdrant',
    name: 'Qdrant',
    category: 'Infrastructure & DB',
    description: 'High-speed vector similarity search engine used for semantic ocean datasets and clause retrieval.',
    relatedIds: ['vector-db', 'rag', 'langchain', 'docker'],
    variant: 'pale',
    size: 'md',
    x: 66,
    y: 38,
    depth: 1.0,
    floatVariant: 'alt',
    delay: 0.5,
  },
  {
    id: 'system-design',
    name: 'System Design',
    category: 'Core Engineering',
    description: 'Structuring modular, scalable backend architectures, data pipelines, and responsive web applications.',
    relatedIds: ['backend-dev', 'dsa', 'aws', 'docker', 'redis'],
    variant: 'navy',
    size: 'lg',
    x: 80,
    y: 41,
    depth: 1.3,
    floatVariant: 'slow',
    delay: 0.7,
  },
  {
    id: 'llm-evals',
    name: 'LLM Evaluations',
    category: 'AI / ML',
    description: 'Systematic evaluation of groundedness, retrieval precision, and response fidelity in language systems.',
    relatedIds: ['guardrails', 'rag', 'agentic-ai'],
    variant: 'white',
    size: 'sm',
    x: 92,
    y: 36,
    depth: 0.75,
    floatVariant: 'alt',
    delay: 1.5,
  },

  // Row 3 — Data Science, Infrastructure & Core Languages
  {
    id: 'guardrails',
    name: 'Guardrails',
    category: 'AI / ML',
    description: 'Safety boundaries and structured output validation ensuring reliable, policy-aligned LLM behavior.',
    relatedIds: ['llm-evals', 'agentic-ai', 'rag'],
    variant: 'white',
    size: 'sm',
    x: 7,
    y: 63,
    depth: 0.9,
    floatVariant: 'slow',
    delay: 1.0,
  },
  {
    id: 'pandas',
    name: 'Pandas',
    category: 'Frameworks',
    description: 'Automated tabular cleaning, transformation, and exploratory statistical analysis for CSV and Excel datasets.',
    relatedIds: ['numpy', 'scikit-learn', 'python', 'sql'],
    variant: 'navy',
    size: 'md',
    x: 19,
    y: 61,
    depth: 1.1,
    floatVariant: 'alt',
    delay: 0.2,
  },
  {
    id: 'numpy',
    name: 'NumPy',
    category: 'Frameworks',
    description: 'Vectorized numerical computing underpinning statistical diagnostics, outlier analysis, and ML workflows.',
    relatedIds: ['pandas', 'scikit-learn', 'python', 'machine-learning'],
    variant: 'pale',
    size: 'sm',
    x: 31,
    y: 62,
    depth: 0.95,
    floatVariant: 'slow',
    delay: 1.4,
  },
  {
    id: 'scikit-learn',
    name: 'Scikit-learn',
    category: 'Frameworks',
    description: 'Classical machine learning pipelines for classification, regression, clustering, and model validation.',
    relatedIds: ['machine-learning', 'pandas', 'numpy', 'python'],
    variant: 'white',
    size: 'md',
    x: 43,
    y: 60,
    depth: 1.2,
    floatVariant: 'alt',
    delay: 0.6,
  },
  {
    id: 'vector-db',
    name: 'Vector Databases',
    category: 'Infrastructure & DB',
    description: 'Embedding storage and semantic nearest-neighbor indexing for low-latency knowledge retrieval.',
    relatedIds: ['qdrant', 'rag', 'mongodb', 'redis'],
    variant: 'navy',
    size: 'md',
    x: 56,
    y: 62,
    depth: 1.05,
    floatVariant: 'slow',
    delay: 0.3,
  },
  {
    id: 'aws',
    name: 'AWS',
    category: 'Infrastructure & DB',
    description: 'Cloud infrastructure concepts and scalable deployment foundations for modern data and backend workloads.',
    relatedIds: ['docker', 'system-design', 'backend-dev'],
    variant: 'royal',
    size: 'md',
    x: 69,
    y: 60,
    depth: 1.15,
    floatVariant: 'alt',
    delay: 0.8,
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'Infrastructure & DB',
    description: 'Reproducible containerized environments for AI pipelines, backend APIs, and database services.',
    relatedIds: ['aws', 'fastapi', 'qdrant', 'backend-dev'],
    variant: 'pale',
    size: 'md',
    x: 81,
    y: 63,
    depth: 0.9,
    floatVariant: 'slow',
    delay: 1.2,
  },
  {
    id: 'redis',
    name: 'Redis',
    category: 'Infrastructure & DB',
    description: 'In-memory caching and fast state storage for responsive APIs and conversational session memory.',
    relatedIds: ['docker', 'backend-dev', 'system-design', 'rest-apis'],
    variant: 'white',
    size: 'sm',
    x: 92,
    y: 59,
    depth: 0.8,
    floatVariant: 'alt',
    delay: 0.5,
  },

  // Row 4 — Databases, Languages & Core Engineering
  {
    id: 'java',
    name: 'Java',
    category: 'Languages',
    description: 'Object-oriented engineering, data structures, and database connectivity built on strong typed foundations.',
    relatedIds: ['dsa', 'sql', 'mysql', 'backend-dev'],
    variant: 'pale',
    size: 'md',
    x: 13,
    y: 83,
    depth: 1.0,
    floatVariant: 'alt',
    delay: 0.7,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Languages',
    description: 'Interactive web interfaces, client-side state orchestration, and full-stack application integration.',
    relatedIds: ['rest-apis', 'backend-dev', 'mongodb'],
    variant: 'white',
    size: 'md',
    x: 26,
    y: 84,
    depth: 1.1,
    floatVariant: 'slow',
    delay: 0.1,
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Languages',
    description: 'Structured querying, relational schema design, and analytical aggregations across transactional data.',
    relatedIds: ['mysql', 'pandas', 'java', 'backend-dev'],
    variant: 'navy',
    size: 'sm',
    x: 37,
    y: 82,
    depth: 0.85,
    floatVariant: 'alt',
    delay: 1.1,
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Infrastructure & DB',
    description: 'Relational database modeling and persistent storage for full-stack web applications.',
    relatedIds: ['sql', 'mongodb', 'java', 'backend-dev'],
    variant: 'pale',
    size: 'sm',
    x: 47,
    y: 85,
    depth: 0.9,
    floatVariant: 'slow',
    delay: 0.4,
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Infrastructure & DB',
    description: 'Flexible document storage for semi-structured application data, logs, and task management systems.',
    relatedIds: ['mysql', 'vector-db', 'javascript', 'backend-dev'],
    variant: 'white',
    size: 'md',
    x: 59,
    y: 84,
    depth: 1.15,
    floatVariant: 'alt',
    delay: 0.9,
  },
  {
    id: 'rest-apis',
    name: 'REST APIs',
    category: 'Infrastructure & DB',
    description: 'Clean, predictable HTTP interfaces connecting frontend clients with AI pipelines and data stores.',
    relatedIds: ['fastapi', 'backend-dev', 'javascript', 'system-design'],
    variant: 'royal',
    size: 'md',
    x: 72,
    y: 83,
    depth: 1.0,
    floatVariant: 'slow',
    delay: 0.2,
  },
  {
    id: 'dsa',
    name: 'Data Structures & Algorithms',
    category: 'Core Engineering',
    description: 'Algorithmic problem solving, complexity optimization, and foundational computer science rigor.',
    relatedIds: ['system-design', 'python', 'java', 'backend-dev'],
    variant: 'navy',
    size: 'lg',
    x: 85,
    y: 83,
    depth: 1.25,
    floatVariant: 'alt',
    delay: 0.6,
  },
  {
    id: 'backend-dev',
    name: 'Backend Development',
    category: 'Core Engineering',
    description: 'End-to-end server architecture, API orchestration, database integration, and reliable service execution.',
    relatedIds: ['fastapi', 'rest-apis', 'system-design', 'mysql', 'mongodb'],
    variant: 'pale',
    size: 'md',
    x: 49,
    y: 49,
    depth: 0.95,
    floatVariant: 'slow',
    delay: 1.3,
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'deepsync',
    index: '01',
    shortTitle: 'DEEPSYNC',
    fullTitle: 'DEEPSYNC — Integrated Oceanographic Data Platform',
    category: '3D Spatial Data & Semantic Retrieval',
    description:
      'An interactive 3D ocean visualization platform integrating oceanographic data and marine species datasets across geographical locations, depths, and time.',
    technologies: ['Python', 'Qdrant', 'LangChain', 'Three.js'],
    imageUrl: PORTFOLIO_ASSETS.deepsyncVisual,
    visualType: 'deepsync',
    githubUrl: 'https://github.com/Shaliniharinath-2006',
    overview:
      'DEEPSYNC bridges fragmented marine science datasets with an immersive 3D spatial exploration interface. Researchers and curious explorers can inspect oceanographic layers and marine species distributions across geographic coordinates, water depths, and temporal intervals.',
    problemStatement:
      'Oceanographic observations and marine biodiversity datasets are typically siloed in tabular archives that obscure vertical depth relationships and spatial-temporal patterns, making cross-dataset exploration slow and unintuitive.',
    proposedSolution:
      'Built an integrated data platform pairing Qdrant vector search and LangChain retrieval with an interactive Three.js 3D underwater visualization environment that maps depth zones, marine species records, and geographic points cohesively.',
    mainFeatures: [
      'Interactive 3D ocean environment organizing data across vertical depth strata',
      'Marine species dataset integration mapped across geographical locations and time',
      'Semantic querying over oceanographic records powered by Qdrant and LangChain',
      'Interactive depth and location exploration controls for oceanographic insights',
    ],
    architecture: [
      {
        stage: '01',
        title: 'Oceanographic Ingestion',
        detail: 'Python preprocessing harmonizes marine species datasets, depth profiles, and geospatial coordinates.',
      },
      {
        stage: '02',
        title: 'Vector Indexing',
        detail: 'Qdrant indexes structured metadata and semantic embeddings for cross-dataset retrieval.',
      },
      {
        stage: '03',
        title: 'Semantic Query Layer',
        detail: 'LangChain translates natural-language oceanographic queries into filtered retrieval calls.',
      },
      {
        stage: '04',
        title: '3D Spatial Viewport',
        detail: 'Three.js renders layered underwater depth zones, coordinates, and interactive species markers.',
      },
    ],
    contribution:
      'Architected the Python data integration workflow, implemented Qdrant vector indexing with LangChain retrieval pipelines, and engineered the interactive 3D ocean visualization layer.',
    galleryCaption: '3D bathymetric ocean strata & semantic marine data exploration',
  },
  {
    id: 'data-analyst-agent',
    index: '02',
    shortTitle: 'DATA ANALYST AGENT',
    fullTitle: 'DATA ANALYST AGENT — Autonomous Data Analysis Platform',
    category: 'Agentic Analytics & Data Engineering',
    description:
      'An AI-powered data analysis platform that allows users to upload CSV and Excel datasets, automate data cleaning and statistical analysis, identify trends and outliers, and generate interactive visualizations with evidence-based insights.',
    technologies: ['Python', 'Pandas', 'NumPy', 'LangGraph'],
    imageUrl: PORTFOLIO_ASSETS.dataAnalystVisual,
    visualType: 'data-analyst',
    githubUrl: 'https://github.com/Shaliniharinath-2006/Data-Analyst-Agent',
    overview:
      'DATA ANALYST AGENT automates the repetitive stages of exploratory data analysis. Users upload CSV or Excel files and collaborate with a stateful LangGraph agent that cleans data, computes statistical summaries, detects anomalies, and generates grounded visualizations.',
    problemStatement:
      'Manual dataset cleaning, summary statistics, outlier checks, and chart creation consume hours before analysts can extract actionable trends—and unstructured LLM chat tools often hallucinate numbers without running real computation.',
    proposedSolution:
      'Designed a stateful LangGraph workflow coupled with deterministic Python, Pandas, and NumPy execution so every statistical summary, outlier flag, and visual insight is computed directly from the uploaded dataset.',
    mainFeatures: [
      'Direct CSV and Excel dataset upload with automated schema profiling and cleaning',
      'Deterministic statistical summaries and trend/outlier identification via Pandas & NumPy',
      'Interactive charts and clean tabular views generated from actual dataset computations',
      'Evidence-based analytical summaries grounded in computed metrics rather than guesswork',
    ],
    architecture: [
      {
        stage: '01',
        title: 'Dataset Ingestion',
        detail: 'Validates uploaded CSV/Excel tables and inspects column data types and missing values.',
      },
      {
        stage: '02',
        title: 'LangGraph Orchestrator',
        detail: 'Routes tasks sequentially across cleaning, statistical profiling, and outlier detection nodes.',
      },
      {
        stage: '03',
        title: 'Computation Engine',
        detail: 'Pandas and NumPy execute transformations, distributions, correlations, and anomaly checks.',
      },
      {
        stage: '04',
        title: 'Insight & Chart Synthesis',
        detail: 'Outputs interactive graphs, structured summaries, and evidence-backed narrative takeaways.',
      },
    ],
    contribution:
      'Built the LangGraph multi-step analytical workflow, implemented Pandas and NumPy cleaning and outlier detection routines, and structured the dashboard insight presentation.',
    galleryCaption: 'Automated dataset cleaning, outlier diagnostics & evidence-based charts',
  },
  {
    id: 'policypilot',
    index: '03',
    shortTitle: 'POLICYPILOT',
    fullTitle: 'POLICYPILOT — AI Insurance Copilot',
    category: 'Multi-Agent Systems & RAG',
    description:
      'An AI-powered multi-agent insurance assistant that analyzes user profiles, retrieves relevant policy clauses using RAG, recommends suitable plans, identifies coverage gaps, and explains insurance terms.',
    technologies: ['Python', 'FastAPI', 'LangGraph', 'RAG', 'Groq LLM'],
    imageUrl: PORTFOLIO_ASSETS.policyPilotVisual,
    visualType: 'policypilot',
    githubUrl: 'https://github.com/Shaliniharinath-2006',
    overview:
      'POLICYPILOT demystifies dense insurance policy documentation through coordinated specialized AI agents. By grounding every recommendation in retrieved policy clauses, it helps users evaluate coverage suitability, spot exclusions, and understand jargon clearly.',
    problemStatement:
      'Insurance policies contain complex clauses, waiting periods, and exclusions buried across lengthy documents, making it difficult for individuals to compare plans or identify coverage gaps confidently.',
    proposedSolution:
      'Engineered a FastAPI and LangGraph multi-agent system backed by a clause-level RAG pipeline and low-latency Groq LLM inference to analyze profiles, retrieve exact clauses, flag coverage gaps, and explain policy terms in plain language.',
    mainFeatures: [
      'User profile analysis aligned against structured coverage requirements',
      'Clause-level Retrieval-Augmented Generation for accurate policy grounding',
      'Specialized multi-agent coordination for plan matching and coverage-gap detection',
      'Plain-language explanations of complex insurance terminology and conditions',
    ],
    architecture: [
      {
        stage: '01',
        title: 'Profile Analyzer Agent',
        detail: 'Interprets user demographics, coverage priorities, and existing policy context.',
      },
      {
        stage: '02',
        title: 'Policy Clause Retriever',
        detail: 'RAG pipeline retrieves exact clauses, exclusions, and benefit limits from policy documents.',
      },
      {
        stage: '03',
        title: 'Gap & Recommendation Graph',
        detail: 'LangGraph coordinates plan ranking and coverage-gap verification using Groq LLM.',
      },
      {
        stage: '04',
        title: 'FastAPI Service & Copilot UI',
        detail: 'Streams grounded plan recommendations and term explanations to the user dashboard.',
      },
    ],
    contribution:
      'Designed the LangGraph multi-agent orchestration, built the FastAPI backend and RAG clause retrieval pipeline, and integrated Groq LLM inference for responsive recommendations.',
    galleryCaption: 'Multi-agent insurance clause retrieval & coverage gap intelligence',
  },
  {
    id: 'alertrix',
    index: '04',
    shortTitle: 'ALERTRIX',
    fullTitle: 'ALERTRIX — AI-Driven Alerts and Monitoring',
    category: 'Environmental AI & Sensor Monitoring',
    description:
      'An AI-powered monitoring platform integrating sensor data for real-time environmental alerts and insights.',
    technologies: ['Python', 'Machine Learning', 'HTML', 'CSS'],
    imageUrl: PORTFOLIO_ASSETS.alertrixVisual,
    visualType: 'alertrix',
    githubUrl: 'https://github.com/Shaliniharinath-2006',
    overview:
      'ALERTRIX combines environmental sensor streams with machine learning models to surface timely risk insights and alerts through an accessible, clean monitoring interface.',
    problemStatement:
      'Raw environmental sensor readings are difficult to interpret at a glance and often fail to warn stakeholders early when conditions drift toward hazardous thresholds.',
    proposedSolution:
      'Developed an AI-driven monitoring pipeline that ingests environmental sensor inputs, runs Python machine learning evaluation for risk patterns, and delivers clear alerts and regional status indicators.',
    mainFeatures: [
      'Real-time integration of environmental sensor readings into a unified monitoring view',
      'Machine learning risk evaluation to surface timely environmental alerts',
      'Clear environmental indicators and risk-level visualization panels',
      'Clean, lightweight HTML/CSS monitoring interface focused on rapid readability',
    ],
    architecture: [
      {
        stage: '01',
        title: 'Sensor Data Feed',
        detail: 'Collects continuous environmental measurements across monitored parameters.',
      },
      {
        stage: '02',
        title: 'ML Risk Evaluation',
        detail: 'Python machine learning pipeline assesses incoming readings for risk anomalies.',
      },
      {
        stage: '03',
        title: 'Alert Dispatch Logic',
        detail: 'Categorizes alert severity and compiles actionable environmental summaries.',
      },
      {
        stage: '04',
        title: 'Monitoring Dashboard',
        detail: 'Presents maps, risk indicators, and real-time alert feeds in a focused web interface.',
      },
    ],
    contribution:
      'Implemented the Python machine learning alert pipeline, sensor data processing workflow, and the responsive HTML/CSS environmental monitoring dashboard.',
    galleryCaption: 'Real-time environmental sensor telemetry & risk alert intelligence',
  },
  {
    id: 'linguaguard',
    index: '05',
    shortTitle: 'LINGUAGUARD',
    fullTitle: 'LINGUAGUARD — NLP Translator and Language Learning Platform',
    category: 'Natural Language Processing & Speech',
    description:
      'An NLP-based language translation and language-learning application designed to make multilingual communication and language learning interactive and accessible.',
    technologies: ['Python', 'NLP', 'Speech-to-Text', 'Text-to-Speech'],
    visualType: 'linguaguard',
    githubUrl: 'https://github.com/Shaliniharinath-2006/LinguaBridge',
    overview:
      'LINGUAGUARD unites multilingual translation with interactive speech and conversational practice in one approachable platform—helping learners move seamlessly from reading translations to speaking with confidence.',
    problemStatement:
      'Conventional translators stop at static text conversion, leaving language learners without integrated speech listening, pronunciation practice, conversational drills, or progress tracking.',
    proposedSolution:
      'Created an end-to-end NLP translation and learning workspace combining text-to-text translation, speech-to-text input, text-to-speech playback, conversational practice, and learning progress tracking.',
    mainFeatures: [
      'Accurate text-to-text multilingual translation across selectable language pairs',
      'Speech-to-text capture and text-to-speech pronunciation playback',
      'Interactive conversational language practice workspace',
      'Structured language-learning progress tracking across practice sessions',
    ],
    architecture: [
      {
        stage: '01',
        title: 'Multimodal Input',
        detail: 'Accepts typed text or spoken audio converted cleanly through speech-to-text.',
      },
      {
        stage: '02',
        title: 'NLP Translation Core',
        detail: 'Processes source language text and generates contextually accurate target translations.',
      },
      {
        stage: '03',
        title: 'Speech & Practice Engine',
        detail: 'Synthesizes text-to-speech playback and guides interactive conversational responses.',
      },
      {
        stage: '04',
        title: 'Learning Progress Tracker',
        detail: 'Tracks practice sessions, vocabulary engagement, and conversational milestones.',
      },
    ],
    contribution:
      'Engineered the NLP translation pipeline, integrated speech-to-text and text-to-speech workflows, and designed the interactive conversational practice and progress tracking experience.',
    galleryCaption: 'Multilingual NLP translation, speech waveforms & conversational practice',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'karyoun',
    company: 'Karyoun Innovations Pvt Ltd',
    role: 'Machine Learning Intern',
    period: 'February 2026 – April 2026',
    domain: 'RAG Systems & Sustainable E-Commerce AI',
    responsibilities: [
      'Built the end-to-end RAG pipeline for Clause Navigator to retrieve relevant clauses and generate context-grounded answers.',
      'Contributed to an e-commerce platform providing sustainability scores for products.',
    ],
  },
  {
    id: 'blitzwork',
    company: 'Blitzwork',
    role: 'Web Developer Intern',
    period: 'June 2025 – July 2025',
    domain: 'Full-Stack Web Engineering',
    responsibilities: [
      'Worked as a full-stack developer on a Task Management System.',
      'Contributed to frontend, backend, and database integration.',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ibm-hypernova',
    event: 'IBM Hackathon — Hypernova 2025',
    placement: '1st Place',
    detail: 'Theme: AI for Sustainability.',
    year: '2025',
    emblem: 'first',
  },
  {
    id: 'wingardium',
    event: 'Wingardium Symposium',
    placement: 'Runner-up',
    detail: 'Cyber Security Department, Sri Sairam Institute of Technology.',
    year: 'Symposium Recognition',
    emblem: 'runner',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ccna',
    title: 'Cisco CCNA Modules 1–3',
    issuer: 'Cisco',
    group: 'Cisco',
  },
  {
    id: 'cisco-python',
    title: 'Cisco Python 1 & 2',
    issuer: 'Cisco',
    group: 'Cisco',
  },
  {
    id: 'cisco-ds',
    title: 'Introduction to Data Science',
    issuer: 'Cisco',
    group: 'Cisco',
  },
  {
    id: 'modern-ai',
    title: 'Introduction to Modern AI',
    issuer: 'Cisco Networking Academy',
    group: 'Cisco',
  },
  {
    id: 'nptel-python',
    title: 'NPTEL Python',
    issuer: 'NPTEL',
    group: 'NPTEL',
  },
  {
    id: 'nptel-java',
    title: 'NPTEL Java',
    issuer: 'NPTEL',
    group: 'NPTEL',
  },
  {
    id: 'nptel-cloud',
    title: 'NPTEL Cloud Computing',
    issuer: 'NPTEL',
    group: 'NPTEL',
  },
  {
    id: 'ibm-ai',
    title: 'IBM AI Fundamentals',
    issuer: 'IBM',
    group: 'IBM & Cloud',
  },
  {
    id: 'coursera-gcp',
    title: 'Introduction to Data Analytics in Google Cloud',
    issuer: 'Coursera',
    group: 'IBM & Cloud',
  },
  {
    id: 'iit-spoken',
    title: 'IIT Spoken Tutorial — R Programming and Java',
    issuer: 'IIT Bombay Spoken Tutorial',
    group: 'Core Programming',
  },
  {
    id: 'java-db',
    title: 'Java Database Engineering',
    issuer: 'Database Engineering Certification',
    group: 'Core Programming',
  },
];
