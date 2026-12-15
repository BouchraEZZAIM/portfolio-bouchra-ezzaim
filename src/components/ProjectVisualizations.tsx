import { Award, Database, Image as ImageIcon, Mic, Scan, ShieldCheck, TrendingUp } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  DEMAND_ILLUSTRATIVE_SERIES,
  MAINTENANCE_COST_DATA,
  WEIBULL_CURVE_DATA,
  type DetailedProject,
} from '../data/projectsData';

export function ProjectCardVisual({ project }: { project: DetailedProject }) {
  if (project.id === 'waste-sorting-cv' && project.galleryImages?.length) {
    return (
      <div className="h-52 w-full bg-[#070C1B] rounded-xl border border-slate-800/90 p-3 flex flex-col justify-between gap-2">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 px-1">
          <span>RecyBot Smart Kiosk &amp; CAD</span>
          <span className="inline-flex items-center gap-1 text-cyan-400">
            <Scan className="w-3.5 h-3.5" />
            <span>YOLOv8s + ResNet50V2</span>
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 flex-1 min-h-0">
          {project.galleryImages.slice(0, 2).map((img, idx) => (
            <div
              key={img.url}
              className="relative rounded-lg overflow-hidden flex flex-col items-center justify-between p-1 min-h-0"
            >
              <div className="flex-1 min-h-0 w-full flex items-center justify-center">
                <img
                  src={img.url}
                  alt={img.caption}
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain drop-shadow-[0_8px_18px_rgba(6,182,212,0.18)]"
                />
              </div>
              <span className="mt-1 text-[10px] font-mono text-cyan-300 shrink-0">
                {idx === 0 ? 'Kiosk Exterior' : 'CAD Assembly'}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.id === 'wecop-marketplace' && project.screenshotUrl) {
    return (
      <div className="h-52 w-full bg-[#070C1B] rounded-xl border border-slate-800/90 p-3 flex items-stretch gap-3">
        <div className="w-28 shrink-0 flex items-center justify-center p-0.5">
          <img
            src={project.screenshotUrl}
            alt="WECOP mobile application interface"
            referrerPolicy="no-referrer"
            className="h-full w-auto object-contain drop-shadow-[0_8px_20px_rgba(139,92,246,0.22)]"
          />
        </div>
        <div className="flex-1 flex flex-col justify-between py-1 min-w-0">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span className="truncate">WECOP App</span>
            <span className="inline-flex items-center gap-1 text-purple-300 shrink-0">
              <Mic className="w-3.5 h-3.5" />
              <span>Voice + AI</span>
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="px-2.5 py-1.5 rounded-md bg-slate-900/80 border border-slate-800">
              <p className="text-[10px] font-mono text-cyan-300">1. Speech-to-Text</p>
              <p className="text-[11px] text-slate-200 truncate">Voice product publishing</p>
            </div>
            <div className="px-2.5 py-1.5 rounded-md bg-slate-900/80 border border-purple-500/30">
              <p className="text-[10px] font-mono text-purple-300">2. AI Marketing</p>
              <p className="text-[11px] text-slate-200 truncate">Automated catalog copy</p>
            </div>
            <div className="px-2.5 py-1.5 rounded-md bg-slate-900/80 border border-blue-500/30">
              <p className="text-[10px] font-mono text-blue-300">3. Firebase Cloud</p>
              <p className="text-[11px] text-slate-200 truncate">Artisan &amp; client roles</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.screenshotUrl && project.id !== 'wvh-bi') {
    return (
      <div className="h-52 w-full rounded-xl overflow-hidden border border-slate-800 bg-[#070C1B]">
        <img
          src={project.screenshotUrl}
          alt={project.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  switch (project.id) {
    case 'demand-forecasting':
      return (
        <div className="h-52 w-full bg-[#070C1B] rounded-xl border border-slate-800/90 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>Demand vs Forecast (Illustrative Layout)</span>
            <span className="text-purple-300">Verified R² = 92.19%</span>
          </div>
          <div className="h-36 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={DEMAND_ILLUSTRATIVE_SERIES} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                <XAxis dataKey="period" tick={{ fill: '#94A3B8', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#94A3B8', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0B1120', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
                <Line type="monotone" dataKey="actual" name="Actual (Illustrative)" stroke="#8B5CF6" strokeWidth={2} dot={{ r: 2.5 }} />
                <Line type="monotone" dataKey="predicted" name="Predicted (Illustrative)" stroke="#06B6D4" strokeWidth={2} strokeDasharray="4 3" dot={{ r: 2.5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      );

    case 'wvh-bi':
      return (
        <div className="h-52 w-full bg-[#070C1B] rounded-xl border border-slate-800/90 p-3 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 px-1">
            <span>Power BI Star-Schema Model</span>
            <span className="text-cyan-400">11 BI Views · ETL</span>
          </div>
          <div className="flex-1 min-h-0 w-full rounded-lg overflow-hidden border border-slate-800/80 bg-[#0B1120] flex items-center justify-center">
            {project.screenshotUrl ? (
              <img
                src={project.screenshotUrl}
                alt="WVH Group Power BI Star-Schema semantic data model"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            ) : (
              <span className="text-xs text-slate-400">Power BI Star-Schema Architecture</span>
            )}
          </div>
        </div>
      );

    case 'citrus-kaggle':
      return (
        <div className="h-52 w-full bg-gradient-to-br from-[#070C1B] via-[#0B1228] to-[#141030] rounded-xl border border-slate-800/90 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>Kaggle Competition Distinction</span>
            <span className="inline-flex items-center gap-1 text-cyan-300">
              <Award className="w-3.5 h-3.5" />
              <span>3rd Place Podium</span>
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3 my-auto">
            <div className="p-3 rounded-lg bg-slate-900/70 border border-slate-800">
              <p className="text-[10px] font-mono text-slate-400">Stage 01</p>
              <p className="text-xs font-medium text-white mt-1">Agronomic EDA &amp; Cleaning</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-900/70 border border-blue-500/30">
              <p className="text-[10px] font-mono text-blue-300">Stage 02</p>
              <p className="text-xs font-medium text-white mt-1">Feature Eng. &amp; 5-Fold CV</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-900/80 border border-cyan-400/40">
              <p className="text-[10px] font-mono text-cyan-300">Result</p>
              <p className="text-sm font-bold text-white mt-0.5">3rd Place</p>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>prediction-de-production-des-agrumes-2025</span>
            <span>Jan. 2026</span>
          </div>
        </div>
      );

    case 'waste-sorting-cv':
      return (
        <div className="h-52 w-full bg-[#070C1B] rounded-xl border border-slate-800/90 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>YOLO Computer Vision Pipeline</span>
            <span className="inline-flex items-center gap-1 text-cyan-400">
              <Scan className="w-3.5 h-3.5" />
              <span>Real-Time Sorting</span>
            </span>
          </div>
          <svg viewBox="0 0 420 112" className="w-full h-28" aria-hidden="true">
            <rect x="8" y="10" width="120" height="92" rx="8" fill="#0B1124" stroke="#06B6D4" strokeDasharray="4 3" />
            <text x="18" y="26" fontSize="9" fill="#22D3EE" fontFamily="JetBrains Mono">PET_BOTTLE</text>
            <rect x="52" y="34" width="32" height="52" rx="6" fill="rgba(6,182,212,0.16)" stroke="#06B6D4" />
            <path d="M128 56 L158 56" stroke="#3B82F6" strokeWidth="1.5" />
            <rect x="158" y="18" width="120" height="76" rx="8" fill="#0F172A" stroke="#8B5CF6" />
            <text x="218" y="48" textAnchor="middle" fontSize="10" fill="#DDD6FE" fontFamily="JetBrains Mono">YOLO Classifier</text>
            <text x="218" y="66" textAnchor="middle" fontSize="9" fill="#94A3B8" fontFamily="JetBrains Mono">Compliance Check</text>
            <path d="M278 56 L308 56" stroke="#06B6D4" strokeWidth="1.5" />
            <rect x="308" y="18" width="104" height="76" rx="8" fill="#0F172A" stroke="#3B82F6" />
            <text x="360" y="48" textAnchor="middle" fontSize="10" fill="#FFFFFF" fontFamily="JetBrains Mono">Sort &amp; Crush</text>
            <text x="360" y="66" textAnchor="middle" fontSize="9" fill="#38BDF8" fontFamily="JetBrains Mono">Actuator Gate</text>
          </svg>
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>PyTorch · OpenCV · Mechatronics</span>
            <span>13-Member Team</span>
          </div>
        </div>
      );

    case 'wecop-marketplace':
      return (
        <div className="h-52 w-full bg-[#070C1B] rounded-xl border border-slate-800/90 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>WECOP Voice-to-Market Architecture</span>
            <span className="inline-flex items-center gap-1 text-purple-300">
              <Mic className="w-3.5 h-3.5" />
              <span>Speech-to-Text + AI</span>
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3 my-auto">
            <div className="p-3 rounded-lg bg-slate-900/70 border border-slate-800">
              <p className="text-[10px] font-mono text-cyan-300">1. Voice Input</p>
              <p className="text-xs font-medium text-white mt-1">Speech-to-Text Artisan Audio</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-900/70 border border-purple-500/30">
              <p className="text-[10px] font-mono text-purple-300">2. AI Copy</p>
              <p className="text-xs font-medium text-white mt-1">Auto Marketing Content</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-900/70 border border-blue-500/30">
              <p className="text-[10px] font-mono text-blue-300">3. Firebase</p>
              <p className="text-xs font-medium text-white mt-1">Vendor &amp; Client Catalog</p>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>Flutter · Firebase Auth &amp; Firestore</span>
            <span>GitHub: wecopapp</span>
          </div>
        </div>
      );

    case 'statistical-reliability':
      return (
        <div className="h-52 w-full bg-[#070C1B] rounded-xl border border-slate-800/90 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>Weibull(β=2.5, η=5) Survival R(t) %</span>
            <span className="text-cyan-400">R² = 0.994 · -58% Cost</span>
          </div>
          <div className="h-36 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={WEIBULL_CURVE_DATA} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                <XAxis dataKey="t" tick={{ fill: '#94A3B8', fontSize: 9.5 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#94A3B8', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0B1120', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="reliability" name="Reliability R(t) %" stroke="#06B6D4" fill="#06B6D4" fillOpacity={0.18} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      );

    default:
      return null;
  }
}

export function ProjectDetailCharts({ project }: { project: DetailedProject }) {
  return (
    <div className="space-y-6">
      {/* Multi-image Gallery (e.g. RecyBot Prototype + CAD) */}
      {project.galleryImages && project.galleryImages.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {project.galleryImages.map((item) => (
            <div
              key={item.url}
              className="rounded-xl overflow-hidden border border-slate-800 bg-[#070C1B] flex flex-col"
            >
              <div className="h-72 flex items-center justify-center p-4">
                <img
                  src={item.url}
                  alt={item.caption}
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain drop-shadow-[0_12px_26px_rgba(6,182,212,0.18)]"
                />
              </div>
              <div className="p-4 border-t border-slate-800 space-y-1">
                {item.badge && (
                  <span className="text-[11px] font-mono text-cyan-400 block">{item.badge}</span>
                )}
                <p className="text-xs text-slate-300 leading-relaxed">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      ) : project.screenshotUrl ? (
        <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#070C1B] p-5 flex flex-col items-center space-y-3">
          {project.id === 'wvh-bi' && (
            <div className="w-full flex items-center justify-between text-xs font-mono">
              <span className="text-white">Power BI Star-Schema Data Model</span>
              <span className="text-cyan-400">Multi-Source Relationships</span>
            </div>
          )}
          <img
            src={project.screenshotUrl}
            alt={project.title}
            referrerPolicy="no-referrer"
            className={
              project.id === 'wvh-bi'
                ? 'w-full h-auto max-h-[420px] object-contain rounded-lg border border-slate-700/70'
                : 'max-h-96 w-auto object-contain drop-shadow-[0_12px_28px_rgba(139,92,246,0.22)]'
            }
          />
          <p className="text-xs text-slate-400">{project.screenshotPlaceholderLabel}</p>
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-700/80 bg-[#070C1B]/70 px-5 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-slate-300">
            <ImageIcon className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>{project.screenshotPlaceholderLabel}</span>
          </div>
          <span className="text-[11px] font-mono text-slate-400 shrink-0">
            Set <code className="text-cyan-300">screenshotUrl</code> in projectsData.ts
          </span>
        </div>
      )}

      {/* Project-Specific Recharts Analytics */}
      {project.id === 'wvh-bi' && (
        <div className="bg-[#070C1B] border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-400" />
              <span>Multi-Source ETL &amp; Centralized Power BI Architecture</span>
            </span>
            <span className="text-cyan-400">11 Interactive Views</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-lg bg-slate-900/70 border border-slate-800 space-y-1">
              <p className="font-mono text-cyan-300">1. Multi-Source Extraction</p>
              <p className="text-slate-200 font-medium">SQL Accounting SDK + AutoCount API</p>
              <p className="text-[11px] text-slate-400">
                Python extraction scripts &amp; Power Query connectors across WVH Accounting, EmiQuest CoSec, and WVH Tax.
              </p>
            </div>
            <div className="p-3.5 rounded-lg bg-slate-900/70 border border-blue-500/30 space-y-1">
              <p className="font-mono text-blue-300">2. Star-Schema Modeling</p>
              <p className="text-slate-200 font-medium">Fact / Dimension Layer + DAX</p>
              <p className="text-[11px] text-slate-400">
                Standardized clients, agents, and DimDate keys powering Invoice Out, Collection Rate, Aging &amp; Margin KPIs.
              </p>
            </div>
            <div className="p-3.5 rounded-lg bg-slate-900/70 border border-purple-500/30 space-y-1">
              <p className="font-mono text-purple-300">3. Centralized BI Delivery</p>
              <p className="text-slate-200 font-medium">11 Interactive Power BI Pages</p>
              <p className="text-[11px] text-slate-400">
                Executive summaries, departmental tracking, debtor aging follow-up, budget vs. actuals, and staff productivity.
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-400">{project.results.chartExplanation}</p>
        </div>
      )}

      {project.id === 'statistical-reliability' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#070C1B] border border-slate-800 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-white">Weibull(β=2.5, η=5) Reliability R(t) &amp; Hazard λ(t)</span>
              <span className="text-cyan-400">Exact Formula</span>
            </div>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={WEIBULL_CURVE_DATA} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                  <XAxis dataKey="t" tick={{ fill: '#94A3B8', fontSize: 10 }} />
                  <YAxis yAxisId="left" tick={{ fill: '#94A3B8', fontSize: 10.5 }} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fill: '#94A3B8', fontSize: 10.5 }} />
                  <Tooltip contentStyle={{ backgroundColor: '#0B1120', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Line yAxisId="left" type="monotone" dataKey="reliability" name="Reliability R(t) %" stroke="#06B6D4" strokeWidth={2.3} dot={false} />
                  <Line yAxisId="right" type="monotone" dataKey="hazard" name="Hazard Rate λ(t)" stroke="#8B5CF6" strokeWidth={2} strokeDasharray="4 3" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-slate-400">
              Because β = 2.5 &gt; 1, the hazard rate λ(t) rises monotonically (wear-out regime), justifying preventive replacement before failure.
            </p>
          </div>

          <div className="bg-[#070C1B] border border-slate-800 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-white">Maintenance Cost C(τ) vs Interval τ (Cf/Cp = 10)</span>
              <span className="text-purple-300">Optimum τ* ≈ 1,773h</span>
            </div>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={MAINTENANCE_COST_DATA} margin={{ top: 10, right: 10, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                  <XAxis dataKey="tau" tick={{ fill: '#94A3B8', fontSize: 10 }} />
                  <YAxis domain={[0.7, 1.9]} tick={{ fill: '#94A3B8', fontSize: 10.5 }} />
                  <Tooltip contentStyle={{ backgroundColor: '#0B1120', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Line type="monotone" dataKey="costIndex" name="Expected Cost / Unit Time" stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 3.5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-slate-400">
              Shows the convex cost-minimization optimum at τ* ≈ 1,773 hours, yielding ~58% cost reduction versus reactive corrective replacement.
            </p>
          </div>
        </div>
      )}

      {project.id === 'demand-forecasting' && (
        <div className="bg-[#070C1B] border border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-purple-300" />
              <span>Actual vs Predicted Demand Curve (Illustrative Placeholder Structure)</span>
            </span>
            <span className="text-cyan-400">Verified R² = 92.19%</span>
          </div>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={DEMAND_ILLUSTRATIVE_SERIES} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="period" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0B1120', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Line type="monotone" dataKey="actual" name="Actual Demand (Illustrative)" stroke="#8B5CF6" strokeWidth={2.4} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="predicted" name="Model Forecast (Illustrative)" stroke="#06B6D4" strokeWidth={2.4} strokeDasharray="4 3" dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-slate-400">{project.results.chartExplanation}</p>
        </div>
      )}

      {project.id === 'citrus-kaggle' && (
        <div className="bg-[#070C1B] border border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>Architecture &amp; Outcome Summary</span>
            </span>
            <span className="text-cyan-400">{project.headlineMetric}</span>
          </div>
          <ProjectCardVisual project={project} />
          <p className="text-xs text-slate-400">{project.results.chartExplanation}</p>
        </div>
      )}

      {project.id === 'waste-sorting-cv' && (
        <div className="bg-[#070C1B] border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-white flex items-center gap-2">
              <Scan className="w-4 h-4 text-cyan-400" />
              <span>RecyBot Vision-to-Shredder Decision Pipeline</span>
            </span>
            <span className="text-cyan-400">{project.headlineMetric}</span>
          </div>
          <svg viewBox="0 0 420 112" className="w-full h-28" aria-hidden="true">
            <rect x="8" y="12" width="124" height="88" rx="8" fill="#0B1124" stroke="#06B6D4" strokeDasharray="4 3" />
            <text x="70" y="38" textAnchor="middle" fontSize="9.5" fill="#22D3EE" fontFamily="JetBrains Mono">Webcam + YOLOv8s</text>
            <text x="70" y="56" textAnchor="middle" fontSize="8.5" fill="#CBD5E1" fontFamily="JetBrains Mono">Bottle &amp; Cap (95%)</text>
            <text x="70" y="72" textAnchor="middle" fontSize="8" fill="#64748B" fontFamily="JetBrains Mono">Conf &gt; 0.85</text>

            <path d="M132 56 L154 56" stroke="#3B82F6" strokeWidth="1.5" />

            <rect x="154" y="12" width="128" height="88" rx="8" fill="#0F172A" stroke="#8B5CF6" />
            <text x="218" y="38" textAnchor="middle" fontSize="9.5" fill="#DDD6FE" fontFamily="JetBrains Mono">ResNet50V2</text>
            <text x="218" y="56" textAnchor="middle" fontSize="8.5" fill="#CBD5E1" fontFamily="JetBrains Mono">Empty Check (100%)</text>
            <text x="218" y="72" textAnchor="middle" fontSize="8" fill="#94A3B8" fontFamily="JetBrains Mono">15-Frame Vote</text>

            <path d="M282 56 L304 56" stroke="#06B6D4" strokeWidth="1.5" />

            <rect x="304" y="12" width="108" height="88" rx="8" fill="#0F172A" stroke="#3B82F6" />
            <text x="358" y="38" textAnchor="middle" fontSize="9.5" fill="#FFFFFF" fontFamily="JetBrains Mono">Arduino + React</text>
            <text x="358" y="56" textAnchor="middle" fontSize="8.5" fill="#38BDF8" fontFamily="JetBrains Mono">ACC / REJ Gate</text>
            <text x="358" y="72" textAnchor="middle" fontSize="8" fill="#94A3B8" fontFamily="JetBrains Mono">216 N·m Shredder</text>
          </svg>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-slate-900/70 border border-slate-800 space-y-1">
              <p className="font-mono text-cyan-300">YOLOv8Seg Baseline</p>
              <p className="text-slate-200 font-semibold tabular-nums">88.1% F1 · 0.855 mAP50</p>
              <p className="text-[11px] text-slate-400">IoU 0.804 · Replaced due to camera misalignment</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-900/70 border border-purple-500/30 space-y-1">
              <p className="font-mono text-purple-300">YOLOv8s + ResNet50V2 Fill</p>
              <p className="text-slate-200 font-semibold tabular-nums">100% Test · 1.0 AUC</p>
              <p className="text-[11px] text-slate-400">Val: 71.4% Acc, 0.548 MCC + hysteresis</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-900/70 border border-blue-500/30 space-y-1">
              <p className="font-mono text-blue-300">8-Brand Classification</p>
              <p className="text-slate-200 font-semibold tabular-nums">100% Val Acc / F1</p>
              <p className="text-[11px] text-slate-400">782 images · 8 Moroccan PET brands (AdamW)</p>
            </div>
          </div>
          <p className="text-xs text-slate-400">{project.results.chartExplanation}</p>
        </div>
      )}

      {project.id === 'wecop-marketplace' && (
        <div className="bg-[#070C1B] border border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-white flex items-center gap-2">
              <Mic className="w-4 h-4 text-purple-300" />
              <span>Voice-to-Market Architecture</span>
            </span>
            <span className="text-cyan-400">{project.headlineMetric}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-lg bg-slate-900/70 border border-slate-800">
              <p className="text-[10px] font-mono text-cyan-300">1. Voice Input</p>
              <p className="text-xs font-medium text-white mt-1">Speech-to-Text Artisan Audio</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-900/70 border border-purple-500/30">
              <p className="text-[10px] font-mono text-purple-300">2. AI Copy</p>
              <p className="text-xs font-medium text-white mt-1">Auto Marketing Content</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-900/70 border border-blue-500/30">
              <p className="text-[10px] font-mono text-blue-300">3. Firebase</p>
              <p className="text-xs font-medium text-white mt-1">Vendor &amp; Client Catalog</p>
            </div>
          </div>
          <p className="text-xs text-slate-400">{project.results.chartExplanation}</p>
        </div>
      )}
    </div>
  );
}
