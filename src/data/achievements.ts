export type AchievementCategory = 
  | 'all' 
  | 'Financial' 
  | 'Operations' 
  | 'Supply Chain' 
  | 'Procurement' 
  | 'Performance' 
  | 'Governance' 
  | 'Digital' 
  | 'Events' 
  | 'Media';

export interface AchievementItem {
  id: string;
  metric: string;
  title: string;
  category: AchievementCategory;
  context: string;
  story: string;
  evidence: string;
}

export type Achievement = AchievementItem;

export const achievementsData: AchievementItem[] = [
  {
    id: "fin-01-profit",
    metric: "+53.3%",
    title: "3-Year Net Profitability Scaling (EGP 14.12M Total)",
    category: "Financial",
    context: "FY 2023–2025 Complete Ledger (2,160 Cases)",
    story: "Expanded annual net profit from EGP 3.62M (2023) → EGP 4.96M (2024, +37.1%) → EGP 5.55M (2025, +11.8%), totaling EGP 14.12M at a 32.44% margin (+56.3% YoY in H1 2025 multi-category audit).",
    evidence: "Full 36-Month Cardiology Case Ledger & Hospital Financial Audit"
  },
  {
    id: "fin-02-revenue",
    metric: "+62.8%",
    title: "3-Year Revenue Expansion (EGP 43.54M Total)",
    category: "Financial",
    context: "FY 2023 → FY 2025 (+27.6% CAGR)",
    story: "Scaled annual revenue from EGP 11.01M (2023) → EGP 14.61M (2024) → EGP 17.92M (2025), peaking at EGP 2.06M/month (Oct 2025) and EGP 4.93M in Q4 2025.",
    evidence: "Full 36-Month Cardiology Case Ledger (N = 2,160 Cases)"
  },
  {
    id: "ops-01-throughput",
    metric: "2,160",
    title: "Audited Cardiology Cases Over 36 Months",
    category: "Operations",
    context: "90–140 Procedures/Mo Range (Peak 96 Cases/Mo)",
    story: "Directed daily clinical operations across 2,160 cardiology cases (60/mo avg, peaking at 96 in Aug 2025 & 250 in Q4 2025) within 90–140 monthly procedures and ~100% readiness.",
    evidence: "Cath Lab 36-Month Operational Ledger & OR Scheduling Records"
  },
  {
    id: "ops-02-cancellations",
    metric: "ZERO",
    title: "Supply-Failure Procedure Cancellations",
    category: "Operations",
    context: "36+ Consecutive Months (Jan 2023 – Apr 2026)",
    story: "Maintained 0 procedure cancellations or delays caused by material stockouts across 36+ consecutive months on 100% imported consumables with zero local substitutes.",
    evidence: "Clinical Governance & Surgical Incident Register"
  },
  {
    id: "sc-01-availability",
    metric: "100%",
    title: "Critical Consumable Availability (Third-Factor Model)",
    category: "Supply Chain",
    context: "3 Consecutive Fiscal Years (EGP 29.42M Spend)",
    story: "Applied 'The Third Factor' Decision Model (Consumption + Reorder Points + Market Conditions) and 6-Step Loop to sustain 100% stock availability through customs holds and FX shocks.",
    evidence: "Cath Lab Material Management Log & TOWN-Profile Decision Framework"
  },
  {
    id: "sc-02-emergency-purchases",
    metric: "40–60%",
    title: "Reduction in Emergency Spot Purchasing",
    category: "Supply Chain",
    context: "Pre-PO Market Intelligence & Forecasting",
    story: "Slashed high-premium emergency purchasing by 40–60% by linking replenishment orders directly to scheduled case types and acting on market signals before PO issuance.",
    evidence: "Procurement Variance & Emergency Order Audit Records"
  },
  {
    id: "proc-01-inflation",
    metric: "+67.4%",
    title: "Cumulative Direct Cost Inflation Absorbed",
    category: "Procurement",
    context: "FX 31 → 70–71 Parallel → 51 Float (~70% Inflation)",
    story: "Held autonomous pricing authority and evaluated purchases as 6-dimension Total-Value Decisions (not lowest price), protecting 32.44% net margin amid ~70% imported consumable inflation.",
    evidence: "36-Month Cost Audit & Macroeconomic Response Review"
  },
  {
    id: "perf-01-romi",
    metric: "+141.2%",
    title: "Physician-Referred Profit Growth (250% ROMI)",
    category: "Performance",
    context: "EGP 2.12M (2023) → EGP 5.11M (2025)",
    story: "Targeted cardiologist outreach generated 250% ROMI, expanded physician-referred profit +141.2%, doubled Private revenue (+103.7%), and lifted Contract profit to EGP 2.79M (44.87% margin).",
    evidence: "36-Month Physician Referral Registry & Category Ledger"
  },
  {
    id: "gov-01-sla",
    metric: "1 Hour MAX",
    title: "Emergency Vendor Response SLA & Leakage Control",
    category: "Governance",
    context: "Loss Cases Cut 9.87% → 1.78%–3.40%",
    story: "Negotiated 1-Hour MAX imaging vendor SLA for 100% uptime, cut negative-profit cases from 9.87% (2023) to 1.78% (2024) and 3.40% (2025) (Private: 8.05% → 0.18%), and quantified EGP 1.02M–5.26M Waiting List gap.",
    evidence: "Biomedical Service Log & 3-Year Case Margin Audit"
  },
  {
    id: "dig-01-software",
    metric: "EGP 0",
    title: "Software Budget for 4 Custom Platforms (~3,570 Hrs)",
    category: "Digital",
    context: "Custom Operational ERP Ecosystem",
    story: "Built 4 standalone operational web/desktop applications (~3,570 development hours) and 6 analytical Excel models on an external software budget of exactly EGP 0.",
    evidence: "Production Systems Architecture & Internal Platforms"
  },
  {
    id: "events-01-conferences",
    metric: "20+",
    title: "Conferences & Medical Events Organized",
    category: "Events",
    context: "National & International Events",
    story: "Directed and organized 20+ premier medical congresses, academic forums, and job fairs (Cairo Derma 500+ delegates, Vascular Surgery Congress, TEDx Zagazig).",
    evidence: "Official Conference Programs & Event Archives"
  },
  {
    id: "media-01-brands",
    metric: "16+ Credits",
    title: "Commercial Film, TV & Documentary Productions",
    category: "Media",
    context: "2014 – Jul 2018 (4 Yrs 7 Mos)",
    story: "Assistant Production Manager, Assistant Director, and Location Manager managing 50+ personnel crews across 16+ productions including Vodafone, Almarai, Cairo Festival City, Huawei G8, Jumia, Sudocrem, Beit El Zakah, Rowad Al-Amaal, The Mist, and Zkryat.",
    evidence: "Master Dossier Section 5.8 & Production Call Sheets"
  }
];
