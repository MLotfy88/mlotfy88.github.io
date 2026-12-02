export interface CapabilityDomain {
  id: string;
  title: string;
  category: string;
  icon: string;
  summary: string;
  competencies: string[];
  evidence: string[];
}

export const capabilityDomains: CapabilityDomain[] = [
  {
    id: "operations",
    title: "OPERATIONS",
    category: "Operations",
    icon: "Activity",
    summary: "Operations Management, Process Optimization, Capacity Planning, Resource Allocation, Workflow Optimization, and Operational Excellence.",
    competencies: [
      "Operations Management",
      "Process Optimization",
      "Capacity Planning",
      "Resource Allocation",
      "Workflow Optimization",
      "Operational Excellence"
    ],
    evidence: [
      "Directed daily execution across 90–140 interventional cardiac catheterization procedures per month with ~100% case readiness.",
      "Optimized room scheduling, turnover, and sterilization cycles to maximize daily case throughput and halve wait times.",
      "Synchronized patient flow between admissions, Cath Lab, CCU/ICU, and general operating theatres."
    ]
  },
  {
    id: "finance",
    title: "FINANCE",
    category: "Finance",
    icon: "PieChart",
    summary: "P&L Management, Financial Analysis, Profitability Analysis, Revenue Management, Budget Management, Cost Control, and Revenue Cycle.",
    competencies: [
      "P&L Management",
      "Financial Analysis",
      "Profitability Analysis",
      "Revenue Management",
      "Budget Management",
      "Cost Control",
      "Revenue Cycle"
    ],
    evidence: [
      "Delivered EGP 43.54M 3-year revenue and EGP 14.12M net profit (32.44% margin) across 2,160 audited cardiology cases (+53.3% 2-yr full-year profit growth; +56.3% YoY in H1 2025 audit).",
      "Restructured billing cycles and SLA-based collection reviews, reducing outstanding balances by 20–30% and cutting negative-profit cases from 9.87% to 1.78%–3.40%.",
      "Absorbed +67.4% cumulative direct cost expansion (~70% consumable inflation) via autonomous pricing authority and case-mix alignment."
    ]
  },
  {
    id: "supply-chain",
    title: "SUPPLY CHAIN",
    category: "Supply Chain",
    icon: "Truck",
    summary: "Supply Chain Management, Medical Supply Chain, Procurement, Vendor Management, Demand Planning, Inventory Management, and Supplier Negotiation.",
    competencies: [
      "Supply Chain Management",
      "Medical Supply Chain",
      "Procurement & Tendering",
      "Vendor Management",
      "Demand Planning",
      "Inventory Management",
      "Supplier Negotiation"
    ],
    evidence: [
      "Applied 'The Third Factor' Decision Model (Consumption + Reorder Points + Market Conditions) to maintain 100% availability on 100% imported consumables across 3 fiscal years.",
      "Slashed emergency spot purchasing by 40–60% via pre-PO market intelligence and 6-dimension Total-Value procurement decisions (never lowest quoted price alone).",
      "Maintained ZERO supply-failure procedure cancellations across 36+ consecutive months despite customs delays and FX shocks (31 → 70–71 → 51)."
    ]
  },
  {
    id: "performance",
    title: "PERFORMANCE",
    category: "Performance",
    icon: "BarChart3",
    summary: "KPI Development, Performance Management, Management Reporting, Data Analysis, and Decision Support.",
    competencies: [
      "KPI Development",
      "Performance Management",
      "Management Reporting",
      "Data Analysis",
      "Decision Support"
    ],
    evidence: [
      "Developed objective multi-criteria performance scorecards and rankings replacing subjective staff evaluations.",
      "Built unified data models linking clinical, inventory, and financial KPIs into daily and monthly executive reviews.",
      "Modeled physician referral economics and scheduling to drive +50% private elective procedure growth."
    ]
  },
  {
    id: "governance",
    title: "GOVERNANCE",
    category: "Governance",
    icon: "ShoppingBag",
    summary: "Governance, Compliance, Quality Assurance, Asset Management, and Equipment Readiness.",
    competencies: [
      "Governance",
      "Compliance",
      "Quality Assurance",
      "Asset Management",
      "Equipment Readiness"
    ],
    evidence: [
      "Re-linked Cath Lab operations to Al-Obour Hospital's institutional framework, eliminating documentation and control gaps.",
      "Directly negotiated 1-Hour MAX emergency response SLA with primary imaging equipment supplier for 100% lab uptime.",
      "Instituted three-criteria procurement sign-off: unit cost vs benchmark, clinical suitability, and regulatory compliance."
    ]
  },
  {
    id: "events-creative",
    title: "EVENTS / CREATIVE",
    category: "Events & Creative",
    icon: "Users2",
    summary: "Event Management, Conference Organization, Medical Events, Production Management, Media Production, and Creative Direction.",
    competencies: [
      "Event Management",
      "Conference Organization",
      "Medical Events",
      "Production Management",
      "Media Production",
      "Creative Direction (Capability)"
    ],
    evidence: [
      "Directed 20+ conferences and events, including Cairo Derma International (500+ attendees) and Vascular Surgery Annual Congress.",
      "Co-Founded TEDx Zagazig (first in Sharkia), directing stage execution, media production, and 400+ attendees.",
      "4 yrs 7 mos (2014–Jul 2018) across 16+ TVCs, TV programs, documentaries & short films (Vodafone, Almarai, Cairo Festival City, Huawei G8, Jumia, Rowad Al-Amaal, The Mist)."
    ]
  },
  {
    id: "digital",
    title: "DIGITAL",
    category: "Digital",
    icon: "Code",
    summary: "Digital Transformation, Operational Analytics, Dashboard Development, Workflow Digitization, Business Intelligence, React, Python, Rust, and Excel.",
    competencies: [
      "Digital Transformation",
      "Operational Analytics",
      "Dashboard Development",
      "Workflow Digitization",
      "Business Intelligence",
      "React, Python, Rust, Excel"
    ],
    evidence: [
      "Built 4 custom internal operational platforms on an external software budget of exactly EGP 0.",
      "Built 6 advanced Excel and Sheets operational analytical models directly mapped to floor workflows.",
      "Established high digital process adoption across nursing, technical, and administrative staff."
    ]
  }
];
