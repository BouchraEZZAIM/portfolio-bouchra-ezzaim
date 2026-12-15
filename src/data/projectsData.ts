export type DetailedProjectCategory =
  | 'All'
  | 'Machine Learning'
  | 'Data Analytics'
  | 'AI'
  | 'Data Science';

export interface WorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectResource {
  label: string;
  url: string;
  note?: string;
}

export interface DetailedProject {
  id: string;
  category: Exclude<DetailedProjectCategory, 'All'>;
  period: string;
  title: string;
  subtitle: string;
  accentColor: 'cyan' | 'blue' | 'purple';
  distinctionBadge?: string;
  // Optional replaceable screenshot path (e.g. '/assets/projects/wvh-dashboard.png')
  screenshotUrl?: string;
  galleryImages?: { url: string; caption: string; badge?: string }[];
  screenshotPlaceholderLabel: string;
  technologies: string[];
  headlineMetric: string;

  // 1. Project Overview
  overview: {
    objective: string;
    contextAndMotivation: string;
    problemSolved: string;
  };

  // 2. Problem Statement
  problemStatement: {
    realWorldProblem: string;
    importance: string;
    challengesAddressed: string[];
  };

  // 3. Dataset & Data Understanding
  dataset: {
    description: string;
    sizeAndStructure: string;
    featuresAndTarget: string;
    explorationAndQuality: string;
  };

  // 4. Methodology & Workflow
  methodology: WorkflowStep[];

  // 5. Technical Implementation
  implementation: {
    languages: string[];
    libraries: string[];
    algorithms: string[];
    tools: string[];
    codeTitle: string;
    codeSnippet: string;
  };

  // 6. Results & Performance
  results: {
    verifiedMetrics: { label: string; value: string; context: string }[];
    findings: string[];
    chartExplanation: string;
  };

  // 7. Key Takeaways
  takeaways: {
    achievements: string[];
    skillsDemonstrated: string[];
    limitationsAndImprovements: string[];
  };

  // 8. Project Resources
  resources: ProjectResource[];
}

// Compute exact Weibull mathematical curves: R(t) = exp(-(t/eta)^beta), lambda(t) = (beta/eta)*(t/eta)^(beta-1)
export const WEIBULL_CURVE_DATA = Array.from({ length: 16 }, (_, idx) => {
  const t = Number((idx * 0.6).toFixed(1)); // thousands of hours: 0 to 9.0
  const beta = 2.5;
  const eta = 5.0;
  const r = Math.exp(-Math.pow(t / eta, beta));
  const hazard = t === 0 ? 0 : (beta / eta) * Math.pow(t / eta, beta - 1);
  return {
    t: `${t}k h`,
    reliability: Number((r * 100).toFixed(1)),
    hazard: Number(hazard.toFixed(3)),
  };
});

// Maintenance cost curve C(tau) for Cf/Cp = 10, Weibull(beta=2.5, eta=5)
export const MAINTENANCE_COST_DATA = [
  { tau: '0.8k h', costIndex: 1.42 },
  { tau: '1.2k h', costIndex: 1.09 },
  { tau: '1.5k h', costIndex: 0.96 },
  { tau: '1.77k h (τ*)', costIndex: 0.92 },
  { tau: '2.2k h', costIndex: 0.98 },
  { tau: '3.0k h', costIndex: 1.18 },
  { tau: '4.0k h', costIndex: 1.49 },
  { tau: '5.0k h', costIndex: 1.77 },
];


// Illustrative structure charts (explicitly labeled as illustrative placeholders, not raw dataset exports)
export const DEMAND_ILLUSTRATIVE_SERIES = [
  { period: 'T1', actual: 120, predicted: 116 },
  { period: 'T2', actual: 145, predicted: 141 },
  { period: 'T3', actual: 132, predicted: 136 },
  { period: 'T4', actual: 168, predicted: 163 },
  { period: 'T5', actual: 184, predicted: 179 },
  { period: 'T6', actual: 171, predicted: 175 },
  { period: 'T7', actual: 198, predicted: 194 },
  { period: 'T8', actual: 210, predicted: 206 },
];

export const DETAILED_PROJECTS: DetailedProject[] = [
  {
    id: 'demand-forecasting',
    category: 'Machine Learning',
    period: 'Dec. 2025 – Jan. 2026',
    title: 'Demand Forecasting & Stockout Prediction',
    subtitle: 'End-to-End Retail Predictive Modeling & SHAP Explainability on FreshRetailNet-50K',
    accentColor: 'purple',
    screenshotPlaceholderLabel: 'Replace with actual notebook output / SHAP summary plot screenshot',
    technologies: ['Python', 'XGBoost', 'LightGBM', 'Random Forest', 'MLP', 'SHAP', 'Scikit-learn'],
    headlineMetric: 'R² = 92.19%',
    overview: {
      objective:
        'Forecast retail product demand accurately and proactively detect stockout risk to optimize inventory replenishment.',
      contextAndMotivation:
        'Perishable and fast-moving retail inventories suffer heavily from both missed sales during stockouts and spoilage from over-ordering. Reliable demand predictions combined with interpretable risk signals enable data-driven inventory planning.',
      problemSolved:
        'Built a unified machine learning workflow predicting sales volume (regression) and identifying stockout events (classification) while explaining driver importance via SHAP.',
    },
    problemStatement: {
      realWorldProblem:
        'Retail supply chains must balance high product availability against holding and waste costs across volatile daily and seasonal demand.',
      importance:
        'Early stockout detection prevents lost revenue and customer churn, while explainable forecasts build planner trust.',
      challengesAddressed: [
        'Handling high-volume retail transaction patterns across the FreshRetailNet-50K dataset.',
        'Capturing non-linear temporal and promotional interactions without overfitting.',
        'Translating black-box ensemble predictions into interpretable business drivers.',
      ],
    },
    dataset: {
      description:
        'FreshRetailNet-50K retail dataset containing multi-store sales and stockout records.',
      sizeAndStructure: '50K-scale retail benchmark dataset (FreshRetailNet-50K).',
      featuresAndTarget:
        'Sales demand volume (regression target) and stockout occurrence indicator (classification target) modeled from temporal, demand-history, and store/item context features.',
      explorationAndQuality:
        'Performed data cleaning, missing-value verification, distribution analysis, and temporal consistency checks prior to modeling.',
    },
    methodology: [
      { step: '01', title: 'Data Collection & Audit', detail: 'Ingested FreshRetailNet-50K and validated schema consistency.' },
      { step: '02', title: 'Preprocessing', detail: 'Cleaned anomalies, formatted temporal indices, and prepared train/validation splits.' },
      { step: '03', title: 'EDA', detail: 'Analyzed sales distributions, seasonality, and stockout frequency patterns.' },
      { step: '04', title: 'Feature Engineering', detail: 'Constructed lag, rolling, and calendar signals for demand and stockout modeling.' },
      { step: '05', title: 'Model Development', detail: 'Trained XGBoost, LightGBM, Random Forest, and MLP regressors plus LightGBM stockout classifier.' },
      { step: '06', title: 'Evaluation & XAI', detail: 'Evaluated R² performance (92.19%) and extracted SHAP feature attributions.' },
    ],
    implementation: {
      languages: ['Python'],
      libraries: ['Scikit-learn', 'XGBoost', 'LightGBM', 'SHAP', 'Pandas', 'NumPy', 'Matplotlib'],
      algorithms: ['XGBoost', 'LightGBM', 'Random Forest', 'Multilayer Perceptron (MLP)'],
      tools: ['Jupyter Notebook', 'Git'],
      codeTitle: 'Model Training & SHAP Attribution Pattern (Python)',
      codeSnippet: `from lightgbm import LGBMRegressor, LGBMClassifier
import shap

# 1. Sales Demand Regression (benchmarked alongside XGBoost, RF, MLP)
demand_model = LGBMRegressor(random_state=42)
demand_model.fit(X_train, y_train)

# 2. Stockout Risk Detection + SHAP Explainability
stockout_clf = LGBMClassifier(random_state=42)
stockout_clf.fit(X_train, y_stockout_train)

explainer = shap.TreeExplainer(stockout_clf)
shap_values = explainer.shap_values(X_val)`,
    },
    results: {
      verifiedMetrics: [
        { label: 'Sales Prediction R²', value: '92.19%', context: 'Verified CV result on FreshRetailNet-50K' },
        { label: 'Models Benchmarked', value: '4 Architectures', context: 'XGBoost, LightGBM, Random Forest, MLP' },
        { label: 'Stockout Detection', value: 'LightGBM + SHAP', context: 'Interpretable stockout risk driver analysis' },
      ],
      findings: [
        'Tree-based gradient boosting models (XGBoost & LightGBM) outperformed single baselines on tabular retail demand.',
        'Pairing LightGBM stockout classification with SHAP revealed actionable drivers behind inventory shortages.',
      ],
      chartExplanation:
        'Note: Actual vs. Predicted curve below is an illustrative placeholder layout for visual structure; verified headline metric is R² = 92.19%. Replace with exported validation residuals when ready.',
    },
    takeaways: {
      achievements: [
        'Achieved R² = 92.19% for retail sales forecasting on FreshRetailNet-50K.',
        'Combined predictive accuracy with SHAP interpretability for inventory teams.',
      ],
      skillsDemonstrated: [
        'Tabular ML Benchmarking',
        'Feature Engineering',
        'Stockout Classification',
        'Explainable AI (SHAP)',
      ],
      limitationsAndImprovements: [
        'External weather or macroeconomic signals could further reduce peak-period errors.',
        'Deploying automated weekly retraining pipelines would sustain performance under demand drift.',
      ],
    },
    resources: [
      {
        label: 'GitHub Repository — Demand Forecasting',
        url: 'https://github.com/khadija2027/Demand-Forecasting-and-Inventory-Safety-in-the-Retail-Sector',
      },
      { label: 'FreshRetailNet-50K Benchmark Reference', url: 'https://huggingface.co/datasets/Dingdong-Inc/FreshRetailNet-50K' },
    ],
  },
  {
    id: 'wvh-bi',
    category: 'Data Analytics',
    period: 'June – Sept. 2026',
    title: 'Data Analytics & Business Intelligence – WVH Group',
    subtitle: 'Towards Centralized Reporting: Multi-Source Accounting ETL & 11-Page Power BI Suite',
    accentColor: 'cyan',
    screenshotUrl: `${import.meta.env.BASE_URL}assets/aistudio/image_b9ffb9e3.png`,
    screenshotPlaceholderLabel: 'Power BI Semantic Model — Multi-Source Star Schema (SQL Accounting SDK & AutoCount API)',
    technologies: ['Power BI', 'DAX', 'Power Query', 'Python', 'SQL Accounting SDK', 'AutoCount API', 'Excel'],
    headlineMetric: '11 Power BI Views',
    overview: {
      objective:
        'Replace fragmented, manual Excel reporting across multiple business units with an automated, centralized Power BI Business Intelligence platform.',
      contextAndMotivation:
        'Completed during a Data Analytics & Business Intelligence internship at WVH Group (in collaboration with UiTM). Management needed real-time visibility into invoicing, cash collection, debtor aging, budgets, and staff productivity.',
      problemSolved:
        'Unified three disconnected accounting environments (WVH Accounting, EmiQuest CoSec, WVH Tax) into one star-schema Power BI reporting layer.',
    },
    problemStatement: {
      realWorldProblem:
        'Financial data lived across separate SQL Accounting databases, AutoCount Tax systems, and manual Excel sheets, causing time-consuming manual consolidation.',
      importance:
        'Centralized reporting eliminates manual reconciliation errors and empowers leadership to monitor cash flow, overdue debtors, and departmental targets.',
      challengesAddressed: [
        'Extracting structured tables from two distinct accounting platforms (SQL Accounting SDK & AutoCount API).',
        'Standardizing client, agent, and staff dimensions across 4 departments.',
        'Designing clear, decision-oriented executive and operational dashboards.',
      ],
    },
    dataset: {
      description:
        'Multi-source corporate accounting tables (invoices, payments, credit notes, products, quotations, debtors) and Excel target/budget sheets.',
      sizeAndStructure:
        'Three accounting environments: SQL Accounting (WVH & EmiQuest) tables (SL_IV, SL_IVDTL, SL_PM, SL_PMDTL) and AutoCount Tax API tables.',
      featuresAndTarget:
        'KPI metrics including Invoice Out, Gross/Net Collection, Collection Rate %, Net Margin %, Debtor Aging Buckets, Referral Fees, and Budget Variance.',
      explorationAndQuality:
        'Cleaned, standardized, and modeled fact and dimension tables into a unified Power BI Star Schema with dedicated DAX measure tables.',
    },
    methodology: [
      { step: '01', title: 'Understand (10%)', detail: 'Audited existing processes, accounting tables, and system relationships.' },
      { step: '02', title: 'Define (30%)', detail: 'Authored Business Requirements Document (BRD) and executive KPI definitions.' },
      { step: '03', title: 'Connect (50%)', detail: 'Extracted SQL Accounting via SDK + Python and WVH Tax via AutoCount API + Power Query.' },
      { step: '04', title: 'Transform (70%)', detail: 'Built unified Star Schema dimension/fact relationships and DAX measures.' },
      { step: '05', title: 'Visualize (100%)', detail: 'Implemented 11 interactive Power BI dashboard pages for executive and operational teams.' },
    ],
    implementation: {
      languages: ['Python', 'DAX', 'M (Power Query)', 'SQL'],
      libraries: ['SQL Accounting SDK', 'AutoCount API', 'Pandas'],
      algorithms: ['Star-Schema Dimensional Modeling', 'Time-Intelligence & Aging Bucketing'],
      tools: ['Power BI', 'Excel', 'Postman'],
      codeTitle: 'DAX Collection Rate & Aging Pattern (Power BI)',
      codeSnippet: `Collection Rate % =
DIVIDE(
    [Net Collection],
    [Invoice Out],
    0
)

-- Fact & Dimension integration across:
-- 1) SQL Accounting SDK -> Python -> CSV (SL_IV, SL_IVDTL, SL_PM)
-- 2) AutoCount API -> Power Query -> Fact Tables
-- 3) Star Schema Relationships -> 11 Interactive Views`,
    },
    results: {
      verifiedMetrics: [
        { label: 'Data Sources Unified', value: '2 Platforms · 3 Envs', context: 'SQL Accounting SDK (Python) & AutoCount API' },
        { label: 'Semantic Architecture', value: 'Star Schema + DAX', context: 'Unified Fact & Dimension tables around DimDate' },
        { label: 'BI Deliverable', value: '11 Power BI Views', context: 'Automated reporting across 4 business units' },
      ],
      findings: [
        'Unified SQL Accounting (WVH & EmiQuest) and AutoCount Tax data into one Power BI semantic model, replacing manual cross-file Excel consolidation.',
        'Structured dedicated DAX measure groups and 11 interactive views covering invoicing, cash collection, debtor aging tracking, referral fees, budgets, and staff productivity.',
      ],
      chartExplanation:
        'Displays the actual Power BI Star-Schema semantic data model linking SQL Accounting, AutoCount API, and departmental tables around DimDate alongside the multi-source ETL pipeline (sample presentation figures are omitted).',
    },
    takeaways: {
      achievements: [
        'Delivered end-to-end BI architecture from API/SDK extraction to 11 interactive Power BI pages.',
        'Replaced manual Excel reporting with automated multi-department KPI tracking.',
      ],
      skillsDemonstrated: [
        'Business Requirements Analysis',
        'Python & API/SDK Data Extraction',
        'Star-Schema Modeling & DAX',
        'Executive Dashboard UX',
      ],
      limitationsAndImprovements: [
        'Source data remains internal to the enterprise (private repository).',
        'Future extensions include scheduled cloud gateway refresh and automated overdue-debtor alerts.',
      ],
    },
    resources: [],
  },
  {
    id: 'citrus-kaggle',
    category: 'Machine Learning',
    period: 'Jan. 2026',
    title: 'Citrus Production Prediction – Kaggle Competition',
    subtitle: 'Competitive Machine Learning Pipeline for Agronomic Yield Forecasting',
    accentColor: 'blue',
    distinctionBadge: '3rd Place – Kaggle Competition',
    screenshotPlaceholderLabel: 'Replace with Kaggle leaderboard / notebook plot screenshot',
    technologies: ['Python', 'Scikit-learn', 'XGBoost', 'LightGBM', 'Pandas', 'Feature Engineering'],
    headlineMetric: '3rd Place · Kaggle',
    overview: {
      objective:
        'Predict citrus agricultural production accurately in a competitive Machine Learning challenge.',
      contextAndMotivation:
        'Accurate agricultural yield prediction supports harvest logistics, market planning, and resource allocation across citrus-producing regions.',
      problemSolved:
        'Developed a disciplined exploratory analysis, feature engineering, and cross-validated predictive modeling pipeline, earning 3rd place on the leaderboard.',
    },
    problemStatement: {
      realWorldProblem:
        'Agricultural production depends on complex interactions across environmental, regional, and historical yield variables.',
      importance:
        'Reliable forecasts help cooperatives and supply chain planners anticipate seasonal surpluses or shortages.',
      challengesAddressed: [
        'Extracting signal from noisy, limited agronomic competition records.',
        'Preventing overfitting to public leaderboard splits via strict validation.',
        'Iterating systematically on domain-informed features.',
      ],
    },
    dataset: {
      description:
        'Competition tabular dataset from "Prédiction de la production des agrumes 2025" on Kaggle.',
      sizeAndStructure: 'Structured tabular competition train/test splits hosted on Kaggle.',
      featuresAndTarget:
        'Agronomic/environmental predictors mapped to regional citrus production target.',
      explorationAndQuality:
        'Conducted exploratory distribution checks, correlation inspection, missing-value handling, and outlier diagnostics.',
    },
    methodology: [
      { step: '01', title: 'EDA & Baseline', detail: 'Explored feature distributions, target skewness, and established a clean CV baseline.' },
      { step: '02', title: 'Preprocessing', detail: 'Handled missing values, categorical encoding, and outlier checks.' },
      { step: '03', title: 'Feature Engineering', detail: 'Engineered domain ratios and interaction features improving CV consistency.' },
      { step: '04', title: 'Model Iteration', detail: 'Trained and tuned gradient boosting & tabular ML models under cross-validation.' },
      { step: '05', title: 'Evaluation & Rank', detail: 'Validated stability across folds and achieved 3rd Place final ranking.' },
    ],
    implementation: {
      languages: ['Python'],
      libraries: ['Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'LightGBM'],
      algorithms: ['Gradient Boosted Decision Trees', 'Cross-Validation Ensembling'],
      tools: ['Kaggle Notebooks', 'Jupyter'],
      codeTitle: 'Cross-Validation Workflow Structure (Python)',
      codeSnippet: `from sklearn.model_selection import KFold
import numpy as np

kf = KFold(n_splits=5, shuffle=True, random_state=42)
oof_preds = np.zeros(len(X))

for train_idx, val_idx in kf.split(X, y):
    model.fit(X.iloc[train_idx], y.iloc[train_idx])
    oof_preds[val_idx] = model.predict(X.iloc[val_idx])`,
    },
    results: {
      verifiedMetrics: [
        { label: 'Final Ranking', value: '3rd Place', context: 'Verified competition podium (Jan. 2026)' },
        { label: 'Validation Strategy', value: 'Cross-Validation', context: 'Focused on out-of-fold generalization' },
        { label: 'Competition Host', value: 'Kaggle', context: 'prediction-de-production-des-agrumes-2025' },
      ],
      findings: [
        'Careful feature engineering and validation discipline drove consistent leaderboard gains over raw baselines.',
        'Avoiding leaderboard overfitting ensured strong private/final evaluation performance.',
      ],
      chartExplanation:
        'Verified achievement: 3rd Place podium. Exported competition residual plots can be linked here when published.',
    },
    takeaways: {
      achievements: [
        'Achieved 3rd Place out of competing ML teams in the Citrus Production Prediction competition.',
      ],
      skillsDemonstrated: [
        'Competitive Tabular ML',
        'Exploratory Data Analysis',
        'Feature Engineering',
        'Cross-Validation Discipline',
      ],
      limitationsAndImprovements: [
        'Incorporating external satellite vegetation indices (NDVI) or granular weather series could enrich future yield models.',
      ],
    },
    resources: [
      {
        label: 'Kaggle Competition Page',
        url: 'https://www.kaggle.com/competitions/prediction-de-production-des-agrumes-2025',
      },
      { label: 'Kaggle Profile (@bouchraezzaim)', url: 'https://www.kaggle.com/bouchraezzaim' },
    ],
  },
  {
    id: 'waste-sorting-cv',
    category: 'AI',
    period: 'Sept. 2025 – Apr. 2026',
    title: 'Intelligent Waste Sorting – Computer Vision',
    subtitle: 'RecyBot Smart PET Kiosk: YOLOv8s + ResNet50V2 Vision, Arduino Actuation & React UI',
    accentColor: 'cyan',
    galleryImages: [
      {
        url: `${import.meta.env.BASE_URL}assets/aistudio/image_1780f991.png`,
        badge: 'Prototype Exterior',
        caption:
          'RecyBot automated PET bottle kiosk (1000 × 1000 × 2000 mm) with deposit chute, touchscreen UI, and 50 L + 20 L drawer.',
      },
      {
        url: `${import.meta.env.BASE_URL}assets/aistudio/Screenshot_2026-12-14_235214-Photoroom_1bfdd353.png`,
        badge: 'Mechanical & Vision CAD',
        caption:
          'Internal 3D CAD assembly: upper conveyor & servo rejection gate feeding the pusher and 216 N·m anti-jamming shredder.',
      },
    ],
    screenshotPlaceholderLabel: 'RecyBot physical prototype & CAD views',
    technologies: ['YOLOv8s', 'ResNet50V2', 'YOLOv8Seg', 'PyTorch', 'OpenCV', 'Python', 'Node.js / React', 'Arduino Mega'],
    headlineMetric: '95% Cap · 100% Brand/Fill',
    overview: {
      objective:
        'Automate PET plastic bottle verification (valid bottle, cap-free, and empty check) inside the RecyBot kiosk prior to high-torque mechanical shredding.',
      contextAndMotivation:
        'Built within a 13-member engineering team as an integrated robotics and AI kiosk (max 1.5 L PET bottles). Since 95% of Moroccan PET bottles are transparent, enforcing compliance before shredding prevents jams and maximizes recycled PET purity.',
      problemSolved:
        'Coupled a dual-stage computer vision pipeline (YOLOv8s + ResNet50V2 with 15-frame temporal stabilization) over Node.js/React touchscreen telemetry to an Arduino Mega controlling steppers, rejection servo, and anti-jamming shredder.',
    },
    problemStatement: {
      realWorldProblem:
        'Filled bottles, remaining caps, and foreign objects jam shredding blades and contaminate recycled PET output.',
      importance:
        'Automated optical compliance gating protects mechanical actuators, preserves shredded material purity, and guides users live on screen.',
      challengesAddressed: [
        'Camera orientation mismatch resolved via matrix transposition domain adaptation for bottle and cap detection.',
        'Transparent PET fill-level ambiguity where YOLOv8Seg instance segmentation proved sensitive to camera alignment.',
        'CPU UI latency bottleneck when executing all three deep-learning models concurrently in real time.',
      ],
    },
    dataset: {
      description:
        'Multi-task vision datasets combining Bottle-Bottle-Cap-Detection-System frames, Roboflow-annotated fill masks, 50 real kiosk fill samples (37 empty / 13 filled), and 782 images across 8 Moroccan water bottle brands.',
      sizeAndStructure:
        'Cap/Bottle: adapted detection set (mean conf > 0.85) · Fill State: 70/15/15 split + augmentation · Brand Classifier: 782 images (85/15 split, 8 classes × 4 bottle sizes).',
      featuresAndTarget:
        'Webcam frames cropped via YOLOv8s bounding boxes into ResNet50V2 binary (Empty vs. Filled) and 8-class brand targets alongside cap detection.',
      explorationAndQuality:
        'Tested lighting (with/without flash), orientations, and alignment; transitioned from YOLOv8Seg (IoU 0.804) to YOLOv8s crop + ResNet50V2 + sigmoid hysteresis.',
    },
    methodology: [
      {
        step: '01',
        title: 'Mechatronics & Control',
        detail:
          'Integrated Stepper 1 conveyor, Futaba S3010 rejection servo, Stepper 2 pusher, and 216 N·m DC shredder (9:1 chain + 2s current-threshold reverse anti-jam) via Arduino Mega.',
      },
      {
        step: '02',
        title: 'Bottle & Cap Detection',
        detail:
          'Adapted YOLOv8s via matrix transposition domain shift to localize PET bottles and detect remaining caps (95% precision).',
      },
      {
        step: '03',
        title: 'Fill-State Modeling',
        detail:
          'Benchmarked YOLOv8Seg (mAP50 0.855, F1 88.1%) before adopting YOLOv8s crop + ResNet50V2 (100% test accuracy, AUC 1.0, MCC 1.0).',
      },
      {
        step: '04',
        title: 'Temporal Stabilization',
        detail:
          'Applied sigmoid hysteresis (s < 0.50 filled, s ≥ 0.72 empty) and 15-frame sliding-window majority vote (≥ 7 filled → REJ, else ACC).',
      },
      {
        step: '05',
        title: 'Brand Classification',
        detail:
          'Trained YOLOv8s + ResNet50V2 (AdamW, LR 0.0003, batch 12) across 8 Moroccan water brands achieving 100% validation accuracy & F1.',
      },
      {
        step: '06',
        title: 'Full-Stack Telemetry',
        detail:
          'Connected Python inference (JSON/CSV) to a Node.js REST API, React touchscreen UI (count, kg, CO₂, bin level), and Arduino serial gates (ACC/REJ/Finished).',
      },
    ],
    implementation: {
      languages: ['Python', 'JavaScript / TypeScript', 'C++ (Arduino)'],
      libraries: ['PyTorch', 'Ultralytics YOLOv8s / YOLOv8Seg', 'ResNet50V2', 'OpenCV', 'Node.js', 'React'],
      algorithms: ['YOLOv8s Detection', 'ResNet50V2 Classification', '15-Frame Hysteresis Vote', 'YOLOv8Seg Benchmark'],
      tools: ['Roboflow', 'Arduino Mega 2560', 'TB6560 & IBT-2 Drivers', 'SolidWorks CAD'],
      codeTitle: 'RecyBot Dual-Gate Inference & Temporal Hysteresis (Python)',
      codeSnippet: `# YOLOv8s (bottle + cap) + ResNet50V2 (empty vs filled) with hysteresis & 15-frame vote
boxes = yolo_bottle_cap.predict(frame, conf=0.5, verbose=False)
if s_empty < 0.50:
    state = "FILLED"
elif s_empty >= 0.72:
    state = "EMPTY"  # hysteresis [0.50, 0.72) preserves prior FILLED state

window.append(1 if state == "FILLED" else 0)  # deque(maxlen=15)
is_empty_ok = sum(window) < 7                 # majority vote across 15 frames
cmd = "ACC\\n" if (has_pet and is_empty_ok and no_cap) else "REJ\\n"
arduino_serial.write(cmd.encode())`,
    },
    results: {
      verifiedMetrics: [
        { label: 'Bottle & Cap (YOLOv8s)', value: '95% Precision', context: 'Mean confidence > 0.85 via matrix transposition' },
        { label: 'Empty vs Filled (Test)', value: '100% Acc · 1.0 AUC', context: 'YOLOv8s + ResNet50V2 · Val: 71.4% Acc, 1.0 AUC' },
        { label: 'Brand Classifier (8 Brands)', value: '100% Val F1', context: '782 images · AdamW (YOLOv8Seg bench: 0.855 mAP50)' },
      ],
      findings: [
        'Replacing YOLOv8Seg (Precision 89.9%, Recall 86.5%, IoU 0.804) with YOLOv8s bounding-box crops + ResNet50V2 eliminated water-level camera misalignment errors.',
        'Sigmoid hysteresis and 15-frame majority voting prevented servo chatter on transient reflections before issuing ACC\\n or REJ\\n over Arduino serial.',
        'Keeping the live Node.js/React interface focused on the two shredding-critical gates (empty + cap-free) resolved CPU latency; real-time brand inference was scoped for GPU edge deployment.',
      ],
      chartExplanation:
        'Displays the RecyBot kiosk prototype and internal CAD assembly alongside the verified YOLOv8s + ResNet50V2 temporal compliance pipeline and benchmarked CV metrics from the final defense.',
    },
    takeaways: {
      achievements: [
        'Delivered an end-to-end physical kiosk uniting mechanical CAD (216 N·m anti-jamming shredder), Arduino Mega control, Node.js/React UI, and multi-model Computer Vision.',
        'Validated 95% cap/bottle precision, 100% test fill-state classification, and 100% validation accuracy across 8 Moroccan PET bottle brands.',
      ],
      skillsDemonstrated: [
        'Computer Vision (YOLOv8s, YOLOv8Seg, ResNet50V2)',
        'Temporal Signal Stabilization & Latency Trade-offs',
        'Full-Stack Robotics Telemetry (Python · Node.js · React · Arduino)',
      ],
      limitationsAndImprovements: [
        'Running all three models simultaneously on CPU introduced UI latency; migrating to embedded GPU / TensorRT unlocks live 8-brand logging alongside compliance gating.',
        'Expanding training data with crushed/deformed bottles and varied kiosk lighting will further harden real-world accuracy.',
      ],
    },
    resources: [],
  },
  {
    id: 'wecop-marketplace',
    category: 'AI',
    period: 'Dec. 2024',
    title: 'WECOP – AI-Powered Marketplace',
    subtitle: 'Inclusive Mobile Application with Voice-to-Text Publishing & AI Marketing Assistance',
    accentColor: 'purple',
    screenshotUrl: `${import.meta.env.BASE_URL}assets/aistudio/Screenshot_2026-12-14_234307-Photoroom_95ba6681.png`,
    screenshotPlaceholderLabel: 'WECOP Flutter mobile app interface',
    technologies: ['Flutter', 'Firebase (Auth, Firestore, Storage)', 'Speech-to-Text', 'Generative AI'],
    headlineMetric: 'Voice + AI · GitHub',
    overview: {
      objective:
        'Empower rural women artisans and cooperatives to promote and sell their products digitally through an accessible, voice-first mobile platform.',
      contextAndMotivation:
        'Many talented rural artisans face digital and literacy barriers that block them from participating in e-commerce. WECOP removes friction using voice input and AI-assisted marketing.',
      problemSolved:
        'Built an inclusive mobile app supporting both vendor and client workflows with Speech-to-Text publishing and AI-generated marketing content.',
    },
    problemStatement: {
      realWorldProblem:
        'Standard e-commerce platforms assume fluent typing and marketing copywriting skills, excluding rural women producers.',
      importance:
        'Accessible AI tools unlock direct market access, fairer margins, and economic autonomy for rural cooperatives.',
      challengesAddressed: [
        'Designing an intuitive mobile UX suitable for users with reading/writing difficulties.',
        'Supporting voice-based product listing and audio communication.',
        'Generating clear marketing descriptions automatically from simple inputs.',
      ],
    },
    dataset: {
      description:
        'Cloud-backed product listings, artisan profiles, images, and audio/text entries persisted in Firebase.',
      sizeAndStructure: 'Real-time NoSQL Firestore collections + Firebase Storage media assets.',
      featuresAndTarget:
        'Vendor product metadata, product photos, voice transcriptions, and AI-assisted marketing text.',
      explorationAndQuality:
        'Structured role-based user flows separating vendor publishing tools from client browsing and messaging.',
    },
    methodology: [
      { step: '01', title: 'User Discovery', detail: 'Identified literacy and digital usability barriers faced by rural cooperatives.' },
      { step: '02', title: 'App Architecture', detail: 'Built cross-platform Flutter UI connected to Firebase backend services.' },
      { step: '03', title: 'Auth & Roles', detail: 'Implemented Firebase Authentication and Firestore models for vendors and clients.' },
      { step: '04', title: 'Speech-to-Text', detail: 'Integrated voice input so artisans can publish products and send messages vocally.' },
      { step: '05', title: 'AI Marketing', detail: 'Added AI content generation to turn simple inputs into polished promotional listings.' },
    ],
    implementation: {
      languages: ['Dart (Flutter)'],
      libraries: ['Firebase Auth', 'Cloud Firestore', 'Firebase Storage', 'Speech-to-Text', 'AI Content APIs'],
      algorithms: ['Speech-to-Text Transcription', 'Generative AI Marketing Copywriting'],
      tools: ['Flutter SDK', 'Firebase Console', 'Git & GitHub'],
      codeTitle: 'Voice-to-AI Listing Flow (Architecture Pseudocode)',
      codeSnippet: `// Vendor Voice-First Publishing Pipeline in WECOP
1. FirebaseAuth.instance.currentUser -> Verify Vendor Role
2. SpeechToText.listen() -> Capture artisan product audio
3. AI Marketing Service -> Convert transcript + image context to listing copy
4. FirebaseStorage + Firestore -> Persist media & publish catalog item`,
    },
    results: {
      verifiedMetrics: [
        { label: 'Source Repository', value: 'wecopapp', context: 'Published on GitHub (Flutter + Firebase)' },
        { label: 'Accessibility Core', value: 'Speech-to-Text', context: 'Voice product publishing & audio messaging' },
        { label: 'AI Assistance', value: 'Marketing Copy', context: 'Automated support for rural artisans' },
      ],
      findings: [
        'Voice-first interfaces dramatically lower onboarding friction for low-literacy sellers.',
        'Pairing Firebase real-time sync with AI copy generation keeps vendor workflows lightweight on mobile.',
      ],
      chartExplanation:
        'Displays the WECOP Flutter mobile application splash screen alongside the end-to-end Voice-to-Market AI workflow.',
    },
    takeaways: {
      achievements: [
        'Designed and built an inclusive AI-assisted marketplace repository (wecopapp) targeting real social impact.',
      ],
      skillsDemonstrated: [
        'Applied AI Integration (Speech-to-Text & Content Gen)',
        'Flutter Mobile Development',
        'Firebase Architecture & Auth',
        'Human-Centered Inclusive UX',
      ],
      limitationsAndImprovements: [
        'Expanding dialectal Arabic / Amazigh voice recognition accuracy would further increase regional adoption.',
      ],
    },
    resources: [
      {
        label: 'GitHub Repository — wecopapp',
        url: 'https://github.com/BouchraEZZAIM/wecopapp',
      },
    ],
  },
  {
    id: 'statistical-reliability',
    category: 'Data Science',
    period: '2025 – 2026',
    title: 'Statistical Reliability Analysis & NASA C-MAPSS Modeling',
    subtitle: 'Weibull Parametric Estimation, Maintenance Optimization, Kaplan-Meier & LSTM RUL',
    accentColor: 'blue',
    screenshotPlaceholderLabel: 'Replace with generated Weibull paper / 3D MLE surface figures from notebook',
    technologies: ['Python', 'SciPy', 'NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow / Keras', 'Matplotlib'],
    headlineMetric: 'Weibull R² = 0.994 · -58% Cost',
    overview: {
      objective:
        'Quantify hardware failure behavior, optimize preventive maintenance intervals, and validate degradation modeling on real NASA C-MAPSS turbofan telemetry.',
      contextAndMotivation:
        'Unplanned compute-server or turbine failures incur severe downtime costs (Cf/Cp = 10), while premature replacements waste useful life. Rigorous reliability statistics identify the exact cost-optimal maintenance policy.',
      problemSolved:
        'Built an end-to-end statistical and ML reliability notebook covering Weibull modeling on 1,000 servers and Remaining Useful Life (RUL) modeling on NASA C-MAPSS FD002.',
    },
    problemStatement: {
      realWorldProblem:
        'Industrial fleets exhibit wear-out behavior (increasing hazard rate λ(t) when β > 1) and censored observations that naive estimators misjudge.',
      importance:
        'Accurate survival and reliability modeling cuts maintenance costs dramatically while preserving system availability.',
      challengesAddressed: [
        'Estimating Weibull shape (β) and scale (η) accurately via both linear regression and Maximum Likelihood (MLE).',
        'Constructing 95% confidence intervals (Student/Delta method & parametric Bootstrap B = 2,000).',
        'Handling ~74% right-censored observations with Kaplan-Meier and scaling to real 53,759-row NASA C-MAPSS telemetry.',
      ],
    },
    dataset: {
      description:
        '1,000-server Weibull(β=2.5, η=5) lifetime dataset (thousands of hours) + real NASA C-MAPSS FD002 degradation dataset.',
      sizeAndStructure:
        '1,000 simulated server lifecycles + NASA C-MAPSS FD002 (53,759 training rows across 259 engines).',
      featuresAndTarget:
        'Time-to-failure / censoring indicators for survival modeling; multi-sensor engine telemetry for KMeans/PCA, Random Forest, and LSTM RUL prediction.',
      explorationAndQuality:
        'Sensitivity analysis across β ∈ {0.5 .. 3.0} illustrating infant mortality, exponential, and wear-out regimes.',
    },
    methodology: [
      { step: '01', title: 'Reliability Modeling', detail: 'Formulated R(t), f(t), and λ(t) under Weibull(β=2.5, η=5) for 1,000 servers.' },
      { step: '02', title: 'Parametric Estimation', detail: 'Estimated β̂ ≈ 2.51, η̂ ≈ 4.92 via Weibull paper (R²=0.994) and MLE.' },
      { step: '03', title: 'Confidence & Survival', detail: 'Computed 95% CIs (Delta & Bootstrap B=2000) and Kaplan-Meier (~74% censoring).' },
      { step: '04', title: 'Maintenance Opt.', detail: 'Solved optimal preventive threshold τ* ≈ 1,773h (~58% cost reduction) & availability A(τ).' },
      { step: '05', title: 'NASA C-MAPSS ML/DL', detail: 'Applied MLE (β≈4.38, η≈225.64), KMeans+PCA, Random Forest, and LSTM RUL prediction.' },
    ],
    implementation: {
      languages: ['Python'],
      libraries: ['NumPy', 'Pandas', 'SciPy', 'Scikit-learn', 'TensorFlow / Keras', 'Matplotlib'],
      algorithms: ['Weibull MLE', 'Kaplan-Meier Estimator', 'KMeans + PCA', 'Random Forest', 'LSTM'],
      tools: ['Jupyter Notebook', 'Google Colab', 'GitHub'],
      codeTitle: 'Weibull Reliability & Maintenance Cost Formulation (Python)',
      codeSnippet: `import numpy as np

def weibull_survival(t, beta=2.5, eta=5.0):
    return np.exp(-((t / eta) ** beta))

def hazard_rate(t, beta=2.5, eta=5.0):
    return (beta / eta) * ((t / eta) ** (beta - 1))

# Optimal preventive threshold tau* ≈ 1,773 hours (Cf/Cp = 10)
# Yields ~58% cost savings vs corrective-only replacement`,
    },
    results: {
      verifiedMetrics: [
        { label: 'Weibull Paper Fit', value: 'R² = 0.994', context: 'β̂ ≈ 2.51, η̂ ≈ 4.92k hours' },
        { label: 'Optimal Threshold τ*', value: '≈ 1,773 h', context: '~58% cost savings vs corrective maintenance' },
        { label: 'NASA C-MAPSS MLE', value: 'β ≈ 4.38, η ≈ 225.64', context: '53,759 rows · 259 engines · LSTM RUL' },
      ],
      findings: [
        'Parallel redundancy architectures significantly extend expected fleet lifetime over series setups.',
        'Preventive replacement at τ* ≈ 1,773h reduces expected cost per unit time by ~58% when Cf/Cp = 10.',
      ],
      chartExplanation:
        'Interactive curves below are computed directly from the project’s exact Weibull(β=2.5, η=5) reliability R(t), hazard λ(t), and preventive maintenance cost equations.',
    },
    takeaways: {
      achievements: [
        'Bridged classical reliability statistics (Weibull, MLE, Kaplan-Meier) with deep learning RUL prediction (LSTM).',
      ],
      skillsDemonstrated: [
        'Statistical & Survival Modeling',
        'Maximum Likelihood Estimation',
        'Optimization Under Uncertainty',
        'Deep Sequence Modeling (LSTM)',
      ],
      limitationsAndImprovements: [
        'Incorporating covariate-dependent Cox proportional hazards would allow unit-specific dynamic maintenance thresholds.',
      ],
    },
    resources: [
      {
        label: 'GitHub Repository — Projet-Statistique-Fiabilite',
        url: 'https://github.com/BouchraEZZAIM/Projet-Statistique-Fiabilite',
      },
      {
        label: 'Open Notebook in Google Colab',
        url: 'https://colab.research.google.com/github/BouchraEZZAIM/Projet-Statistique-Fiabilite/blob/main/Projet_statistique.ipynb',
      },
    ],
  },
];
