export interface FinancialComparisonItem {
  growth: string;
  metric: string;
  context: string;
}

export interface MultiYearDataPoint {
  year: string;
  revenueStatus: string;
  profitStatus: string;
  note: string;
}

export const financialMetrics = {
  comparison: [
    {
      growth: "EGP 14.12M",
      metric: "3-Year Audited Net Profit",
      context: "FY 2023–2025 Cardiology Ledger (2,160 cases): EGP 3.62M (2023) → EGP 4.96M (2024, +37.1%) → EGP 5.55M (2025, +11.8%) at 32.44% net margin."
    },
    {
      growth: "+53.3%",
      metric: "Full-Year Net Profit Growth (2-Yr)",
      context: "+23.8% 2-year profit CAGR (FY 2023 → FY 2025), alongside +56.3% YoY profit growth to EGP 2,978,995 in H1 2025 multi-category audit."
    },
    {
      growth: "EGP 43.54M",
      metric: "3-Year Audited Revenue (+62.8%)",
      context: "Annual revenue expanded from EGP 11.01M (2023) → EGP 14.61M (2024, +32.7%) → EGP 17.92M (2025, +22.7%; +27.6% CAGR)."
    },
    {
      growth: "689 → 795",
      metric: "Annual Case Volume (2,160 Total)",
      context: "FY 2025 grew +17.6% YoY (peak 96 cases in Aug 2025; Q4 2025 reached 250 cases & EGP 1.71M net profit, +116.5% vs Q4 2023)."
    },
    {
      growth: "15,983 → 22,544",
      metric: "Avg Revenue / Case (EGP, +41.1%)",
      context: "Average revenue per cardiology procedure rose +41.1% (2023→2025) through case-mix optimization and autonomous replacement-cost pricing."
    },
    {
      growth: "+141.2%",
      metric: "Physician-Referral Profit Growth",
      context: "Net profit from physician-referred cases grew from EGP 2.12M (2023) → EGP 3.79M (2024) → EGP 5.11M (2025); Contract margin hit 44.31%."
    }
  ],
  trendData: [
    { year: "2023 (Full Year)", revenueStatus: "EGP 11,012,035 (689 cases)", profitStatus: "EGP 3,618,264 (32.9%)", note: "Unit restructuring, billing controls & inventory stabilization" },
    { year: "2024 (Full Year)", revenueStatus: "EGP 14,610,185 (+32.7%)", profitStatus: "EGP 4,960,083 (+37.1%)", note: "Third-Factor pricing & loss-making cases cut 9.87% → 1.78%" },
    { year: "2025 (Full Year)", revenueStatus: "EGP 17,922,525 (+22.7%)", profitStatus: "EGP 5,545,651 (+11.8%)", note: "795 cases · Q4 peak EGP 1.71M profit · >EGP 4M 2026 target surpassed early" }
  ],
  growthDrivers: [
    {
      title: "Autonomous Pricing & Third-Factor Market Intelligence",
      detail: "Tracked global macro, FX (31 → 70–71 parallel → 51 post-float), and customs conditions with direct pricing authority—adjusting tariffs proactively before purchase orders were issued."
    },
    {
      title: "Optimized Private & Contract Case-Mix",
      detail: "Scaled Private revenue +103.7% (435 → 554 cases, cutting Private loss cases from 8.05% to 0.18%) and Contract profit to EGP 2.79M (+42.2% YoY, 44.87% margin) in FY 2025."
    },
    {
      title: "Physician Referral Expansion (+141.2% Profit)",
      detail: "Targeted cardiologist outreach generated 250% ROMI and more than doubled physician-referral profit from EGP 2.12M (2023) to EGP 5.11M (2025)."
    },
    {
      title: "Elimination of Loss-Making Leakage & Invoice Audits",
      detail: "Cut overall negative-profit cases from 9.87% (2023) to 1.78%–3.40%, audited 100% of vendor invoices, and quantified EGP 1.02M–5.26M in 3-year Waiting List opportunity."
    }
  ]
};

export const operatingUnderPressure = {
  title: "OPERATING UNDER PRESSURE",
  subtitle: "Sustained 3-Year Profit Growth (+53.3%) Despite +67.4% Cost Expansion & ~70% Consumable Inflation",
  contextFactors: [
    { factor: "FX Shortage", description: "Banks & CBE could not supply USD; severe FX scarcity disrupted import planning." },
    { factor: "Parallel Peak (70–71)", description: "Official EGP 31 vs black-market peak EGP 70–71 before the 31 → 51 float landed mid-purchasing-cycle." },
    { factor: "100% Imported / Customs", description: "Catheter essentials (stents, balloons) are 100% imported with zero local alternative, and cargo sat stuck at customs." },
    { factor: "Material Inflation", description: "~70% price inflation on critical medical consumables and +45.1% cumulative avg cost/case expansion." },
    { factor: "Interest & Energy Pressure", description: "+600 bps interest-rate shock alongside rising fuel, freight, and electricity operating costs." },
    { factor: "Supply Uncertainty", description: "Widespread cancellations in competitor facilities due to missing stents, balloons, and catheters." }
  ],
  howIResponded: [
    { strategy: "Third-Factor Decision Model", action: "Replaced static reorder points with Consumption Rates + Reorder Points + Market Conditions, acting before shortages hit." },
    { strategy: "Autonomous Pricing Authority", action: "Tracked global news, geopolitical shifts, currency spreads, and energy crises—making pricing and timing decisions directly." },
    { strategy: "Total-Value Procurement", action: "Evaluated every purchase across 6 dimensions (benchmarks, replacement cost, lead times, demand/capital, reliability, compliance)—never lowest price alone." },
    { strategy: "Demand Planning", action: "Built procedure-linked replenishment models tied directly to consultant bookings, slashing emergency spot-purchasing by 40–60%." },
    { strategy: "Inventory & Custody Control", action: "Governed stocks via custom barcode software and in-OR carts, maintaining 100% availability for 36+ consecutive months." },
    { strategy: "6-Step Operating Loop", action: "Executed Anticipate → Plan → Source → Control → Deliver → Measure continuously to shield revenue and working capital." },
    { strategy: "Cost & Margin Discipline", action: "Audited 100% of vendor invoices and eliminated billing leakage, maintaining 32.44% 3-year net margin across 2,160 cases." }
  ],
  bottomLine: "EGP 14.12M cumulative net profit (+53.3% 2-yr growth) and ZERO supply-failure cancellations across 36+ months despite +67.4% cumulative direct cost expansion."
};
