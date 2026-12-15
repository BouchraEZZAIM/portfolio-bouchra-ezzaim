export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconKey: 'code' | 'bar-chart' | 'cpu' | 'brain' | 'wrench';
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  coursework: string[];
  logoMonogram: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  category: string;
  period: string;
  shortDescription: string;
  problemStatement: string;
  methodology: string;
  technologies: string[];
  keyResults: string[];
  githubUrl: string;
  githubLabel: string;
  kaggleUrl?: string;
  visualKind: 'bi' | 'demand' | 'kaggle' | 'vision' | 'ccus';
  badgeText?: string;
}

export interface GitHubRepoItem {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  highlights: string[];
  url: string;
}

export interface AchievementItem {
  id: string;
  type: 'Competition' | 'Hackathon';
  rankOrBadge: string;
  title: string;
  issuerOrEvent: string;
  date: string;
  description: string;
  url?: string;
  linkLabel?: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'Bouchra Ezzaim',
  title: 'Industrial Engineering Student | Data Science & AI Enthusiast',
  heroIntro:
    'Transforming complex industrial and business datasets into predictive models, interactive analytics, and actionable intelligence.',
  portraitUrl: `${import.meta.env.BASE_URL}assets/aistudio/photo__1__ac1f1f7c.png`,
  cvPdfUrl: `${import.meta.env.BASE_URL}assets/aistudio/Bouchra_Ezzaim_CV_847b2328.pdf`,
  email: 'Bouchra.EZZAIM@emines.um6p.ma',
  phone: '+212 624-150978',
  linkedinUrl: 'https://www.linkedin.com/in/bouchra-ezzaim/',
  githubUrl: 'https://github.com/BouchraEZZAIM/',
  kaggleProfileUrl: 'https://www.kaggle.com/bouchraezzaim',
  kaggleCompetitionUrl:
    'https://www.kaggle.com/competitions/prediction-de-production-des-agrumes-2025',
};

export const ABOUT_CONTENT = {
  summary:
    'I am a final-year Industrial Management Engineering student at EMINES – Mohammed VI Polytechnic University (UM6P), specializing in Industrial Data Science. My academic foundation combines applied mathematics, operations research, and modern machine learning.',
  focus:
    'With an analytical and systems-oriented mindset, I enjoy bridging engineering operations and data intelligence—building predictive demand models, multi-source Business Intelligence architectures, computer vision pipelines, and techno-economic sustainability studies.',
  highlights: [
    { label: 'Education', value: 'EMINES – UM6P (2024 – 2027)' },
    { label: 'Focus Track', value: 'Industrial Data Science & AI' },
    { label: 'Languages', value: 'Arabic · French · English · Spanish' },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core scripting, querying & automation',
    iconKey: 'code',
    skills: ['Python', 'SQL', 'VBA', 'Java', 'REST APIs & SDKs'],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    subtitle: 'BI architecture, reporting & KPIs',
    iconKey: 'bar-chart',
    skills: ['Power BI (DAX & Power Query)', 'Excel', 'Data Visualization', 'KPI Modeling'],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    subtitle: 'Tabular modeling, forecasting & explainability',
    iconKey: 'cpu',
    skills: ['Scikit-learn', 'Regression', 'Classification', 'XGBoost', 'LightGBM', 'Random Forest', 'SHAP'],
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning & AI',
    subtitle: 'Vision, sequence modeling & speech',
    iconKey: 'brain',
    skills: ['Neural Networks (MLP, LSTM)', 'CNN & Computer Vision', 'NLP & Speech-to-Text', 'PyTorch'],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Development, versioning & process simulation',
    iconKey: 'wrench',
    skills: ['Git', 'GitHub', 'Jupyter Notebook', 'Postman', 'Aspen Plus', 'Firebase'],
  },
];

// Strictly professional experiences only (no cities, no academic degrees)
export const PROFESSIONAL_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'wvh-group',
    role: 'Data Analytics & Business Intelligence Intern',
    company: 'WVH Group (in collaboration with Universiti Teknologi MARA – UiTM)',
    period: 'June 2026 – Sept. 2026',
    responsibilities: [
      'Gathered and analyzed business requirements across Tax, Accounting, and Corporate Secretarial units to define executive KPIs and reporting standards.',
      'Extracted and centralized accounting records via SQL Accounting SDK (Python) and AutoCount API (Power Query) into a unified Power BI data model.',
      'Designed and built multi-page interactive Power BI dashboards (11 pages) to automate management reporting and monitor collection, aging, budget, and staff performance.',
    ],
  },
  {
    id: 'crsa-um6p',
    role: 'Remote Sensing Immersion Intern',
    company: 'Centre de Remote Sensing (CRSA) – UM6P',
    period: 'March 2026',
    responsibilities: [
      'Applied remote sensing workflows and satellite imagery analysis techniques to monitor land-use dynamics and territorial evolution.',
    ],
  },
  {
    id: 'leoni-agadir',
    role: 'Logistics & Supply Chain Operations Intern',
    company: 'LEONI – Logistics & Value Chain Management Department',
    period: 'June 2025',
    responsibilities: [
      'Observed industrial inventory control, procurement coordination, and internal material flow organization across a manufacturing site.',
      'Supported operational handling, raw material tracking, and production line supply workflows.',
    ],
  },
];

// Dedicated academic education section (no cities)
export const EDUCATION_HISTORY: EducationItem[] = [
  {
    id: 'emines-um6p',
    institution: 'EMINES – School of Industrial Management, UM6P',
    degree: 'Engineering Cycle in Industrial Management — Option: Industrial Data Science',
    period: '2024 – 2027',
    logoMonogram: 'UM6P · EMINES',
    coursework: [
      'Probability & Statistics',
      'Optimization',
      'Machine Learning',
      'Deep Learning',
      'Edge Analytics',
      'Corporate Finance & Strategy',
      'Lean Management',
      'Cryptography & Cybersecurity',
      'Quantum Computing',
    ],
  },
  {
    id: 'cpge-safi',
    institution: 'Classes Préparatoires aux Grandes Écoles (CPGE)',
    degree: 'Mathematics & Physics Track (MP)',
    period: '2022 – 2024',
    logoMonogram: 'CPGE · MP',
    coursework: ['Linear Algebra', 'Multivariable Calculus', 'Probability', 'Classical & Quantum Physics'],
  },
];

// Featured Projects (all factual, no sample telemetry charts)
export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'bi-analytics',
    title: 'Data Analytics & Business Intelligence — Centralized Reporting',
    category: 'Business Intelligence & ETL',
    period: 'June – Sept. 2026 · WVH Group & OCP HSE',
    shortDescription:
      'Unified multi-source financial & operational reporting replacing manual Excel workflows with automated ETL pipelines and multi-page Power BI dashboards.',
    problemStatement:
      'Accounting, Tax, and Corporate Secretarial teams relied on disconnected systems (SQL Accounting, AutoCount, Excel), creating manual preparation overhead and delayed visibility into cash collection and aging.',
    methodology:
      'Built automated extraction pipelines via SQL Accounting SDK (Python) and AutoCount API (Power Query), designed a star-schema Power BI model with DAX measures, and delivered 11 interactive views (plus VBA/Power BI HSE KPI tracking at OCP).',
    technologies: ['Power BI', 'DAX', 'Python', 'SQL Accounting SDK', 'AutoCount API', 'Power Query', 'VBA'],
    keyResults: [
      'Centralized multi-source financial reporting across 3 accounting environments and 4 business units (WVH)',
      'Delivered an 11-page interactive Power BI suite with unified Star-Schema modeling and DAX KPIs for invoicing, collection, aging, and budget tracking',
      'Automated HSE compliance KPIs and document deadline tracking via VBA & Power BI (OCP)',
    ],
    githubUrl: '',
    githubLabel: 'Private Enterprise Project',
    visualKind: 'bi',
  },
  {
    id: 'demand-forecasting',
    title: 'Demand Forecasting & Machine Learning (FreshRetailNet-50K)',
    category: 'Predictive Modeling & Explainability',
    period: 'Dec. 2025 – Jan. 2026',
    shortDescription:
      'Multi-model retail sales forecasting benchmark and stockout risk detection powered by gradient boosting and SHAP interpretability.',
    problemStatement:
      'Retail operations face revenue loss from stockouts and holding costs from overstocking, requiring accurate demand forecasts alongside transparent explanations of key drivers.',
    methodology:
      'Preprocessed the FreshRetailNet-50K dataset, engineered temporal and lag features, benchmarked XGBoost, LightGBM, Random Forest, and MLP regressors, trained a LightGBM stockout detector, and analyzed predictions with SHAP.',
    technologies: ['Python', 'XGBoost', 'LightGBM', 'Random Forest', 'MLP', 'SHAP', 'Scikit-learn'],
    keyResults: [
      'Achieved R² = 92.19% on sales demand prediction across FreshRetailNet-50K',
      'Detected stockout events using LightGBM classification to support replenishment decisions',
      'Quantified feature contributions via SHAP values for transparent inventory management',
    ],
    githubUrl: 'https://github.com/khadija2027/Demand-Forecasting-and-Inventory-Safety-in-the-Retail-Sector',
    githubLabel: 'GitHub Repository',
    visualKind: 'demand',
  },
  {
    id: 'citrus-kaggle',
    title: 'Citrus Production Prediction – Kaggle Competition',
    category: 'Competitive Machine Learning',
    period: 'Jan. 2026',
    badgeText: '3rd Place · Kaggle',
    shortDescription:
      'Achieved 3rd place in an agricultural Machine Learning competition predicting regional citrus production through systematic feature engineering and model ensembling.',
    problemStatement:
      'Forecasting citrus yield accurately under noisy environmental and agronomic variables requires careful handling of outliers, domain features, and generalization across unseen regions.',
    methodology:
      'Performed exploratory data analysis, engineered agronomic and seasonal features, validated tree-based and ensemble models via cross-validation, and iterated systematically on leaderboard feedback.',
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost', 'LightGBM', 'Feature Engineering'],
    keyResults: [
      'Secured 3rd Place overall on the Kaggle competition leaderboard',
      'Delivered reproducible cross-validated predictive pipeline tuned for generalization',
    ],
    githubUrl: 'https://github.com/BouchraEZZAIM/',
    githubLabel: 'Editable GitHub Link',
    kaggleUrl: 'https://www.kaggle.com/competitions/prediction-de-production-des-agrumes-2025',
    visualKind: 'kaggle',
  },
  {
    id: 'computer-vision-waste',
    title: 'Computer Vision & Intelligent Waste Sorting',
    category: 'Computer Vision & Robotics',
    period: 'Sept. 2025 – Apr. 2026',
    shortDescription:
      'Real-time YOLO computer vision system integrated into an automated smart recycling kiosk to detect, classify, and verify plastic bottles before crushing.',
    problemStatement:
      'Manual waste sorting introduces contamination and slows recycling throughput; automated kiosks must accurately identify valid plastic bottles before engaging mechanical crushing.',
    methodology:
      'Collaborated in a 13-person engineering team combining mechanical crushing/sorting hardware with a YOLO object-detection pipeline for real-time bounding-box detection, classification, and compliance verification.',
    technologies: ['YOLO', 'PyTorch', 'Computer Vision', 'OpenCV', 'Python', 'Embedded Actuation'],
    keyResults: [
      'Built real-time object detection and classification workflow to verify bottle compliance',
      'Integrated vision inference outputs directly with automated sorting and crushing control logic',
    ],
    githubUrl: '',
    githubLabel: 'Academic Robotics Project',
    visualKind: 'vision',
  },
  {
    id: 'ccus-sustainability',
    title: 'CCUS – Carbon Capture & Industrial Sustainability (LFP Batteries)',
    category: 'Industrial Sustainability & Techno-Economic Modeling',
    period: 'Jan. – Feb. 2025 · NGB Materials (INNOVX)',
    shortDescription:
      'Techno-economic assessment of sustainable LFP battery manufacturing combining waste valorization, solar PV integration, and >90% CO₂ capture.',
    problemStatement:
      'Battery cathode manufacturing is energy- and emissions-intensive, requiring viable pathways to decarbonize thermal processes without compromising industrial feasibility.',
    methodology:
      'Worked within a 14-person team to model energy efficiency, waste valorization loops, solar photovoltaic integration, and post-combustion CO₂ capture (>90%) with techno-economic evaluation.',
    technologies: ['Aspen Plus', 'Techno-Economic Analysis', 'CO₂ Capture (CCUS)', 'Solar PV', 'Process Optimization'],
    keyResults: [
      'Evaluated CO₂ capture configurations achieving >90% emissions capture potential',
      'Assessed combined energy savings and waste valorization economics across LFP production routes',
    ],
    githubUrl: 'https://github.com/BouchraEZZAIM/',
    githubLabel: 'Editable GitHub Link',
    visualKind: 'ccus',
  },
];

// Additional verified open-source GitHub repositories
export const GITHUB_REPOSITORIES: GitHubRepoItem[] = [
  {
    id: 'repo-reliability',
    name: 'Projet-Statistique-Fiabilite',
    description:
      'Statistical reliability modeling of 1,000 compute servers (Weibull R²=0.994, MLE, 95% confidence intervals, ~58% maintenance cost optimization, Kaplan-Meier) + NASA C-MAPSS (FD002) modeling with KMeans, Random Forest, and LSTM.',
    technologies: ['Python', 'SciPy', 'Scikit-learn', 'TensorFlow/LSTM', 'Jupyter'],
    highlights: ['Weibull R² = 0.994', '~58% cost optimization', 'NASA C-MAPSS LSTM'],
    url: 'https://github.com/BouchraEZZAIM/Projet-Statistique-Fiabilite',
  },
  {
    id: 'repo-wecop',
    name: 'wecopapp',
    description:
      'AI-powered inclusive mobile platform (Flutter + Firebase) supporting rural women cooperatives with Speech-to-Text voice publishing and AI-assisted marketing content generation.',
    technologies: ['Flutter', 'Firebase', 'Speech-to-Text', 'Generative AI'],
    highlights: ['Voice-first UI', 'AI marketing copy', 'Firebase Auth & Firestore'],
    url: 'https://github.com/BouchraEZZAIM/wecopapp',
  },
];

// Strictly the 2 verified competitions (no unverified certificates)
export const COMPETITIONS_LIST: AchievementItem[] = [
  {
    id: 'kaggle-3rd',
    type: 'Competition',
    rankOrBadge: '3rd Place',
    title: 'Citrus Production Prediction — Kaggle Competition',
    issuerOrEvent: 'Kaggle Machine Learning Competition',
    date: 'Jan. 2026',
    description:
      'Ranked 3rd place in a competitive Machine Learning challenge centered on exploratory analysis, agronomic feature engineering, and predictive modeling.',
    url: 'https://www.kaggle.com/competitions/prediction-de-production-des-agrumes-2025',
    linkLabel: 'View Competition',
  },
  {
    id: 'mckinsey-3rd',
    type: 'Hackathon',
    rankOrBadge: '3rd Place',
    title: 'Strategy Consulting Hackathon — UM6P Benguerir Case Competition',
    issuerOrEvent: 'McKinsey Consultants Jury',
    date: 'Dec. 2026',
    description:
      'Formulated quantitative strategic recommendations on an enterprise business case and pitched before a jury of McKinsey consultants.',
  },
];
