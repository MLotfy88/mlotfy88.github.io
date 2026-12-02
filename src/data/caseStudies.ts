export interface CaseStudy {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  domain: string;
  timeframe: string;
  impactSummary: string;
  problem: string;
  whatISaw: string;
  whatIDid: string;
  whatIBuilt: string;
  result: string;
  demonstrates: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "case-01-profitability-transformation",
    number: 1,
    title: "Profitability Transformation",
    subtitle: "3-Year P&L Turnaround (EGP 14.12M Net Profit) Through Macroeconomic Shocks",
    domain: "Financial Performance & Strategy",
    timeframe: "FY 2023 – FY 2025 (36 Months)",
    impactSummary: "EGP 43.54M revenue (+62.8%) & EGP 14.12M net profit (+53.3% 2-yr growth; +56.3% H1 2025 YoY) across 2,160 audited cardiology cases.",
    problem: "The Cardiac Catheterization Unit operated with limited financial visibility and high negative-profit leakage (9.87% of cases lost money in 2023). Macroeconomic shocks—FX surging from 31 to 70–71 parallel before resetting to 51 post-float mid-cycle—drove ~70% consumable inflation and +67.4% cumulative direct cost expansion.",
    whatISaw: "Management made decisions without real-time visibility: pricing was static, 100% imported stents and balloons sat stuck at customs, and Waiting List cases consumed capacity below consumable cost.",
    whatIDid: "Traced every clinical case across 36 months (2,160 cases); exercised autonomous pricing authority informed by macro & geopolitical tracking; prioritized Private (+103.7% 3-yr rev) & Contract (44.31% margin) mix; and expanded physician referrals (+141.2% referral profit).",
    whatIBuilt: "Advanced profitability & revenue tracking models in Excel, real-time cost monitoring & variance ledgers, and executive board reporting dashboards.",
    result: "Delivered EGP 14.12M 3-year net profit (32.44% margin): EGP 3.62M (2023) → EGP 4.96M (2024, +37.1%) → EGP 5.55M (2025, +11.8%), cutting loss-making cases from 9.87% to 1.78%–3.40% and hitting +56.3% YoY in the H1 2025 multi-category audit.",
    demonstrates: "P&L stewardship, autonomous pricing authority, financial analysis, and margin turnaround under severe economic inflation."
  },
  {
    id: "case-02-inventory-procurement",
    number: 2,
    title: "Inventory & Procurement Optimization",
    subtitle: "The Third Factor Model: Eliminating Emergency Buys & Securing 100% Availability",
    domain: "Supply Chain & Procurement",
    timeframe: "2023 – 2026",
    impactSummary: "40–60% reduction in emergency purchasing, 100% stock availability, and ZERO cancellations across 36+ consecutive months (2,160 cases).",
    problem: "Catheter essentials (stents, balloons) are 100% imported with zero local alternative. Reactive manual ordering, customs clearance delays, and mid-cycle FX devaluations threatened life-critical stockouts and 40%+ emergency spot-buying premiums.",
    whatISaw: "Classic replenishment (Consumption Rates + Reorder Points) fails in unstable economies; purchasing was reactive, unlinked to surgical schedules, and blind to external FX and customs lead-time risks.",
    whatIDid: "Pioneered 'The Third Factor' Decision Model (Consumption + Reorder Points + Market Conditions) and the 6-Step Loop (Anticipate → Plan → Source → Control → Deliver → Measure), treating every purchase as a 6-dimension Total-Value Decision with 3-criteria sign-off.",
    whatIBuilt: "Custom web-based Inventory Management Platform (~320 hrs) with live barcode scanning and automated reorder alerts, plus the 6-Input Market Intelligence Radar.",
    result: "Slashed emergency purchasing by 40–60%; maintained 100% stock availability across 3 consecutive fiscal years (EGP 29.42M direct spend); and achieved ZERO supply-failure cancellations across 36+ consecutive months.",
    demonstrates: "Medical supply chain mastery, Third-Factor forecasting, Total-Value procurement, and vendor contract governance."
  },
  {
    id: "case-03-revenue-cycle",
    number: 3,
    title: "Revenue Cycle & Collection Improvement",
    subtitle: "Eliminating Billing Leakage & Restructuring Receivables",
    domain: "Revenue Cycle & Cash Management",
    timeframe: "2023 – 2025",
    impactSummary: "20–30% reduction in outstanding balances and elimination of unbilled intra-operative consumables.",
    problem: "Post-procedure billing suffered from unbilled consumables, delayed insurance claim documentation, and uncollected copayments, causing significant accounts receivable backlogs and cash leakage.",
    whatISaw: "Intra-operative items used in surgery were frequently omitted from the final billing file, patient admissions records lacked verified copayment documentation, and collection reviews were ad-hoc.",
    whatIDid: "Instituted a mandatory digital clinical consumption sign-off inside the catheterization suite; synchronized patient admissions documentation with discharge cashiering; and enforced weekly SLA-based collection reviews.",
    whatIBuilt: "End-to-End Billing Tracker & Cash Management Desktop System, providing immediate reconciliation between clinical implants used and final patient/insurance claims.",
    result: "Cut outstanding balances by 20–30%; achieved 100% reconciliation accuracy between physical clinical consumption and financial billing; and resolved disputed patient accounts.",
    demonstrates: "Revenue cycle management (RCM), accounts receivable optimization, cashiering governance, and financial reconciliation."
  },
  {
    id: "case-04-governance-restructuring",
    number: 4,
    title: "Governance & Control Restructuring",
    subtitle: "Transforming Scattered Operations into a Unified Institutional System",
    domain: "Operational Governance & Hospital Integration",
    timeframe: "2023 – 2024",
    impactSummary: "Cath Lab administratively and operationally re-linked to Al-Obour Hospital's institutional framework with 100% audit readiness.",
    problem: "The unit suffered from fragmented workflows, inventory control gaps, financial vulnerabilities, documentation inconsistencies, and a lack of centralized governance—operating previously as an administratively separate entity from the main hospital.",
    whatISaw: "Operational routines operated in isolation without institutional oversight, reporting was inconsistent, biomedical maintenance SLAs were unenforced, and accountability lines were blurred.",
    whatIDid: "Conducted an exhaustive operational audit of every control gap; prioritized risks by operational impact; redesigned core clinical workflows; and embedded standardized daily documentation into nursing and administrative routines.",
    whatIBuilt: "Standardized Operational Reporting Framework, Nursing KPI Performance Monitoring System, and negotiated a binding 1-Hour MAX emergency response SLA with imaging equipment vendors.",
    result: "Substantially lowered operational and compliance risk, standardized workflows end-to-end, strengthened audit readiness, and successfully re-linked the unit to the hospital's executive governance structure.",
    demonstrates: "Operational restructuring, institutional governance, clinical compliance, and change management."
  },
  {
    id: "case-05-digital-transformation",
    number: 5,
    title: "Digital Transformation",
    subtitle: "Zero-Budget Internal Systems Architecture",
    domain: "Systems Engineering & HealthTech",
    timeframe: "2023 – 2025",
    impactSummary: "Established practical digital workflows across 4 custom web applications and 6 analytical models on EGP 0 external software budget.",
    problem: "Critical operational activities depended on fragmented paper logbooks and manual transcription, while hospital capital budgets had zero allocation for multi-million enterprise software (ERP/HIS) licenses.",
    whatISaw: "Management needed real-time visibility into inventory, patient flow, and P&L, but capital wasn't available; off-the-shelf software would require months of costly customization.",
    whatIDid: "Mapped all clinical and administrative processes; designed clean relational data structures; built 4 custom operational web tools using AI-assisted development methods and 6 advanced analytical models; and deployed them directly to the floor.",
    whatIBuilt: "1) Cath Lab Inventory Management Platform, 2) Case Accounting & Cash Management System, 3) Financial & Operational Analytics Dashboard, 4) Nursing KPI Monitoring System; plus 6 integrated Excel engines.",
    result: "Established practical digital workflows at an external software cost of exactly EGP 0, providing complete operational visibility and audit control.",
    demonstrates: "Practical digital systems building, zero-budget operational innovation, frontline user adoption, and process standardization."
  },
  {
    id: "case-06-decision-support",
    number: 6,
    title: "Management Information & Decision Support",
    subtitle: "Eliminating Data Silos with Unified Executive Dashboards",
    domain: "Analytics & Executive Reporting",
    timeframe: "2023 – 2025",
    impactSummary: "Unified single source of truth created across financial, inventory, and clinical operations, enabling real-time strategic decision making.",
    problem: "Management had no unified visibility. Data was scattered across isolated departmental silos—financial records, inventory logs, and performance reports existed with no integration, making strategic decision-making slow, retrospective, and inconsistent.",
    whatISaw: "Physician scheduling was blind to inventory availability; financial forecasts were disconnected from clinical volume backlogs; and executive leadership received fragmented monthly reports.",
    whatIDid: "Identified every data silo across admissions, clinical suites, pharmacy, and accounting; selected strategic operational KPIs; built a unified relational data model; and deployed live executive dashboards.",
    whatIBuilt: "Unified Executive Management Dashboard connecting daily procedure volume, consumable run-rates, physician case splits, and net contribution yields in real time.",
    result: "Established a trusted Single Source of Truth for the entire department; replaced guesswork with data-driven strategy; and enabled instantaneous executive interventions on cost overruns.",
    demonstrates: "Business intelligence, cross-functional data modeling, executive decision support, and operational transparency."
  },
  {
    id: "case-07-commercial-romi",
    number: 7,
    title: "Physician Referral & Capacity Strategy",
    subtitle: "+50% Growth in Private Elective Cases via Physician Relations & Scheduling",
    domain: "Commercial Strategy & Physician Relations",
    timeframe: "2024 – 2025",
    impactSummary: "+50% YoY volume growth in Private category cases and optimized afternoon cath lab suite utilization.",
    problem: "The unit had no structured approach to physician referrals or procedure volume growth. New cases came exclusively through passive word-of-mouth, with no proactive effort to engage external cardiologists or expand high-value private patient volume.",
    whatISaw: "Top interventional cardiologists in the surrounding governorate were referring cases to competing private centers due to lack of awareness of Al-Obour's modernized cath lab suite and reliable consumable availability.",
    whatIDid: "Designed and executed a targeted physician referral strategy: conducted direct clinical outreach and facility tours with regional cardiologists; organized targeted medical awareness sessions; and connected every outreach initiative directly to actual procedure bookings.",
    whatIBuilt: "Physician Referral Economics & Scheduling Tracker, modeling referral conversion rates, procedural category mix, and net contribution margins per physician.",
    result: "Delivered +50% YoY growth in Private category procedures; optimized elective room schedule utilization during afternoon blocks; and significantly expanded departmental operating returns.",
    demonstrates: "Commercial strategy, physician relationship management, ROI tracking, and healthcare business development."
  },
  {
    id: "case-08-lost-revenue-discovery",
    number: 8,
    title: "Lost Revenue Discovery",
    subtitle: "Uncovering & Quantifying EGP 1.02M–5.26M (3-Yr) / EGP 2.5M+ in Lost Revenue Opportunities",
    domain: "Financial Diagnostics & Capacity Analytics",
    timeframe: "FY 2023 – FY 2025",
    impactSummary: "Quantified EGP 1.02M–5.26M in 3-year Waiting List lost-revenue opportunities across 234 audited cases (EGP 2.5M+ in multi-category executive review).",
    problem: "The unit suffered from unquantified revenue leakage: long waiting lists for cardiac procedures were treated as a clinical backlog rather than an addressable commercial and capacity opportunity.",
    whatISaw: "Patients on the waiting list experienced extended delays and frequently dropped off or sought treatment elsewhere, while cath lab suites sat idle during late afternoons due to fixed staffing schedules and static pricing.",
    whatIDid: "Conducted an in-depth financial analysis of the Waiting List pricing structure (see Master Dossier Section 6.10); modeled capacity expansion scenarios; quantified the exact financial cost of room turnaround bottlenecks; and proposed tiered afternoon scheduling.",
    whatIBuilt: "Cath Lab Capacity Analysis & Waiting List Revenue Recovery Model, quantifying item-by-item and hour-by-hour revenue leakage.",
    result: "Transformed invisible operational delays into an executive-level business case: identified EGP 2.5M+ in recoverable revenue and provided the operational roadmap to capture it without expanding capital assets.",
    demonstrates: "Financial diagnostics, revenue discovery, capacity optimization, and executive business modeling."
  }
];
