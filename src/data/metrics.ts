export interface HeroMetric {
  id: string;
  metric: string;
  value: string;
  label: string;
  context: string;
  detail: string;
}

export interface SecondaryMetric {
  value: string;
  label: string;
  context: string;
}

export const heroMetrics: HeroMetric[] = [
  {
    id: "profit-growth",
    metric: "+53.3%",
    value: "+53.3%",
    label: "Full-Year Net Profit Growth (3-Yr)",
    context: "FY 2023–2025 Cardiology Ledger (2,160 cases): EGP 3.62M → EGP 4.96M → EGP 5.55M (EGP 14.12M cumulative profit; +56.3% YoY in H1 2025 multi-category audit).",
    detail: "FY 2023–2025 Audited Ledger · +23.8% CAGR"
  },
  {
    id: "monthly-procedures",
    metric: "2,160",
    value: "2,160",
    label: "3-Yr Audited Cardiology Cases",
    context: "36 consecutive months (FY 2023–2025, avg 60/mo, peak 96/mo in Aug 2025) within 90–140 monthly operational procedures.",
    detail: "90–140 Procedures/Mo Operating Range"
  },
  {
    id: "cancellations-zero",
    metric: "ZERO",
    value: "ZERO",
    label: "Supply-Failure Cancellations",
    context: "Zero procedural cancellations due to stock or supply failure sustained across 36+ consecutive months on 100% imported consumables.",
    detail: "Mission-Critical Reliability · Jan 2023 – Apr 2026"
  },
  {
    id: "conferences-count",
    metric: "20+",
    value: "20+",
    label: "Conferences & Events Directed",
    context: "Directed premier international medical congresses (Cairo Derma, Vascular Surgery), academic symposia, and TEDx Zagazig.",
    detail: "Medical Congresses, Symposia & TEDx Leadership"
  },
  {
    id: "experience-years",
    metric: "15+",
    value: "15+",
    label: "Years Multi-Sector Experience",
    context: "Cross-functional career spanning Healthcare, FMCG Manufacturing, HealthTech SaaS, Telecom, Media, and Live Events.",
    detail: "Accumulated Operational Breadth (2008 – 2026)"
  },
  {
    id: "systems-built",
    metric: "4 Systems",
    value: "4 Systems",
    label: "Operational Platforms Built",
    context: "Built 4 custom internal operational platforms (~3,570 development hours) using AI-assisted tools, with EGP 0 external software spend.",
    detail: "Technology as an Operational Enabler"
  }
];

export const secondaryMetrics: SecondaryMetric[] = [
  {
    value: "EGP 43.54M",
    label: "3-Year Audited Revenue",
    context: "FY 2023–2025 (+62.8% growth; EGP 14.12M net profit at 32.44% margin)"
  },
  {
    value: "100%",
    label: "Critical Stock Availability",
    context: "3 Consecutive Fiscal Years · 100% Imported Consumables"
  },
  {
    value: "40–60%",
    label: "Emergency Purchasing Reduction",
    context: "Achieved via Third-Factor & procedure-linked replenishment modeling"
  },
  {
    value: "+67.4%",
    label: "Cost Inflation Absorbed",
    context: "Cumulative direct cost absorbed across FX shocks (31→70–71→51) & ~70% inflation"
  },
  {
    value: "+141.2%",
    label: "Physician Referral Profit Growth",
    context: "EGP 2.12M (2023) → EGP 5.11M (2025) · 250% ROMI"
  }
];
