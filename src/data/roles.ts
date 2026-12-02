export interface RoleLens {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  pitch: string;
  focusAreas: string[];
  keyMetrics: { label: string; value: string }[];
  targetPositions: string;
  recommendedCvTitle: string;
  cvFileNamePdf: string;
}

export const roleLenses: RoleLens[] = [
  {
    id: "all",
    number: "00",
    title: "Master Profile (All Lenses)",
    subtitle: "Healthcare Operations Director • Business Operations • Supply Chain & Procurement",
    pitch: "A comprehensive executive presentation integrating multi-sector leadership across healthcare administration, departmental P&L turnaround, practical internal system building, and mission-critical supply chain governance.",
    focusAreas: [
      "Clinical Unit Operations & Turnaround (2,160 Audited Cases)",
      "Third-Factor Supply Chain & Market Intelligence",
      "Departmental P&L Stewardship (EGP 14.12M 3-Yr Profit)",
      "Internal Digital Systems Building (~3,570 Hrs, EGP 0 Budget)",
      "Resilience Under ~70% Consumable Inflation & FX Shocks"
    ],
    keyMetrics: [
      { label: "3-Yr Net Profit", value: "EGP 14.12M" },
      { label: "2-Yr Profit Growth", value: "+53.3%" },
      { label: "Supply Cancellations", value: "Zero (36+ Mos)" },
      { label: "Operational Platforms Built", value: "4 Platforms" }
    ],
    targetPositions: "Healthcare Operations Director • General Manager • Business Operations Director",
    recommendedCvTitle: "Executive General CV",
    cvFileNamePdf: "./cv/Mahmoud_Lotfy_CV_Executive_General.pdf"
  },
  {
    id: "healthcare-operations",
    number: "01",
    title: "Healthcare Operations",
    subtitle: "Clinical Governance, Surgical Throughput & Hospital Unit Leadership",
    pitch: "Over 5+ years directing a high-acuity Cardiac Catheterization Unit (2,160 audited cardiology cases over 36 months; 90–140 total procedures/month). Delivered EGP 43.54M revenue and EGP 14.12M net profit (+53.3% 2-yr growth; +56.3% H1 2025 YoY), cut loss-making cases from 9.87% to 1.78%–3.40%, and achieved zero supply cancellations across 36+ consecutive months.",
    focusAreas: [
      "Cath Lab & Specialized Surgical Unit Direction",
      "Clinical Workflow Optimization & Turnaround",
      "Capacity Planning & Scheduling (2,160 Cases / 36 Mos)",
      "Cross-Functional Operational Oversight (~45 Personnel)",
      "Clinical Consumables Governance (100% Imported Stents/Balloons)"
    ],
    keyMetrics: [
      { label: "3-Yr Audited Cases", value: "2,160" },
      { label: "3-Yr Net Profit", value: "EGP 14.12M" },
      { label: "2-Yr Profit / H1 YoY", value: "+53.3% / +56.3%" },
      { label: "Operational Oversight", value: "~45 Personnel" }
    ],
    targetPositions: "Healthcare Operations Director • Hospital Operations Manager • Cath Lab Operations Lead • Director of Clinical Services",
    recommendedCvTitle: "Healthcare Operations CV",
    cvFileNamePdf: "./cv/Mahmoud_Lotfy_CV_Healthcare_Operations.pdf"
  },
  {
    id: "supply-chain",
    number: "02",
    title: "Supply Chain",
    subtitle: "Medical Consignment Governance, Continuous Readiness & Vendor SLAs",
    pitch: "Pioneered 'The Third Factor' Decision Model (Consumption Rates + Reorder Points + Market Conditions) and 6-Step Loop (Anticipate → Plan → Source → Control → Deliver → Measure). Protected 100% imported consumables (zero local substitutes) through customs holds and FX shocks across 36+ consecutive months with ZERO supply disruptions across 2,160 clinical cases (EGP 43.54M revenue).",
    focusAreas: [
      "The Third Factor Decision Model & Pre-PO Market Intelligence",
      "6-Step Loop: Anticipate → Plan → Source → Control → Deliver → Measure",
      "100% Imported Consumables & Customs Risk Mitigation",
      "Vendor Response SLAs (1-Hour MAX Emergency)",
      "Emergency Purchasing Reduction (40–60%)"
    ],
    keyMetrics: [
      { label: "Critical Stock Availability", value: "100%" },
      { label: "Supply Disruptions", value: "ZERO (36+ Mos)" },
      { label: "Emergency Orders", value: "-40% to -60%" },
      { label: "Cost Inflation Absorbed", value: "+67.4%" }
    ],
    targetPositions: "Supply Chain Manager • Materials Manager • Healthcare Supply Chain Lead • Director of Supply Chain",
    recommendedCvTitle: "Supply Chain Management CV",
    cvFileNamePdf: "./cv/Mahmoud_Lotfy_CV_Supply_Chain.pdf"
  },
  {
    id: "procurement",
    number: "03",
    title: "Procurement",
    subtitle: "Strategic Sourcing, Commercial Negotiations & Cost Control",
    pitch: "Directed strategic sourcing, vendor negotiations, and contract compliance across 30+ regional pharmaceutical and surgical suppliers. Mitigated >70% currency-driven price spikes via forward volume commitments, audited 100% of vendor invoices against contracted price books, and mitigated single-source supply risks.",
    focusAreas: [
      "Commercial Contract & Tariff Negotiations",
      "100% Vendor Invoice Auditing Against Master Price Books",
      "Multi-Tier Supplier Redundancy & Dual Sourcing",
      "Consumable Replacement-Cost Price Indexing",
      "Emergency Surcharge & Fee Containment"
    ],
    keyMetrics: [
      { label: "Invoices Audited", value: "100%" },
      { label: "Inflation Mitigated", value: ">70%" },
      { label: "Single-Source Risks", value: "Mitigated" },
      { label: "Supplier Partners", value: "30+ Vendors" }
    ],
    targetPositions: "Head of Procurement • Strategic Sourcing Specialist • Purchasing Lead • Commercial Sourcing Manager",
    recommendedCvTitle: "Procurement & Sourcing CV",
    cvFileNamePdf: "./cv/Mahmoud_Lotfy_CV_Procurement.pdf"
  },
  {
    id: "demand-planning",
    number: "04",
    title: "Demand Planning & Inventory",
    subtitle: "Calibrated Safety Stocks, Dynamic Reorder Points & Barcode Governance",
    pitch: "Transformed reactive purchasing into an automated, predictive demand planning engine. Built rolling 30-day forecast models tied directly to consultant procedure schedules, slashing costly spot orders by 40–60% and achieving 100% physical vs ledger reconciliation.",
    focusAreas: [
      "Procedure-Linked Demand Planning",
      "Rolling 30-Day Forecast Models",
      "Consignment Inventory Governance",
      "Dynamic Safety Stocks & Reorder Points",
      "Barcode Tracking & Expiry Date Management"
    ],
    keyMetrics: [
      { label: "Reconciliation Accuracy", value: "100%" },
      { label: "Stock Discrepancy", value: "0.0%" },
      { label: "Forecast Horizon", value: "Rolling 30 Days" },
      { label: "Emergency Spot Orders", value: "-40% to -60%" }
    ],
    targetPositions: "Demand Planner • Inventory Control Specialist • Materials Planning Lead • Healthcare Inventory Controller",
    recommendedCvTitle: "Demand Planning & Inventory CV",
    cvFileNamePdf: "./cv/Mahmoud_Lotfy_CV_Demand_Planning.pdf"
  },
  {
    id: "business-operations",
    number: "05",
    title: "Business Operations & Management",
    subtitle: "Departmental P&L Stewardship, Margin Turnaround & Systemic Scaling",
    pitch: "Turned the Cath Lab into the hospital's growth engine across 36 audited months (2,160 cases): delivered EGP 43.54M revenue (+62.8%) and EGP 14.12M net profit (+53.3% 2-yr growth; +56.3% H1 2025 YoY) using the Three-Perspective Framework (Market + Business + Operation), autonomous pricing, and 4 internal platforms (~3,570 hrs) on EGP 0 budget.",
    focusAreas: [
      "3-Year P&L Stewardship (EGP 14.12M Profit / +53.3%)",
      "Three-Perspective Decision Framework & Autonomous Pricing",
      "Physician Referral Growth (+141.2% Profit; 250% ROMI)",
      "Operational Restructuring & Leakage Cut (9.87% → 1.78%–3.40%)",
      "Internal ERP Systems Building (~3,570 Hrs, EGP 0 Budget)"
    ],
    keyMetrics: [
      { label: "3-Yr Net Profit", value: "EGP 14.12M" },
      { label: "2-Yr Rev / Profit Growth", value: "+62.8% / +53.3%" },
      { label: "Software Budget", value: "EGP 0" },
      { label: "Hospital Contribution", value: "~20% Total" }
    ],
    targetPositions: "Business Operations Lead • Operations & Strategy Director • P&L Manager • Operational Scaling Director",
    recommendedCvTitle: "Business Operations CV",
    cvFileNamePdf: "./cv/Mahmoud_Lotfy_CV_Business_Operations.pdf"
  },
  {
    id: "logistics-operations",
    number: "06",
    title: "Logistics & Operations",
    subtitle: "Warehouse Management, Material Movement & Field Operations",
    pitch: "Direct frontline logistics leadership across FMCG factory warehouses (Verona Sweets) and high-stakes commercial film productions (Vodafone, Huawei). Expert in strict FIFO rotation, staging layouts, fleet/crew movement, and high-tempo operational diplomacy.",
    focusAreas: [
      "Warehouse Physical Layout & FIFO Governance",
      "FMCG Raw Material Staging & Stock Rotation",
      "High-Stakes Media Production Location Logistics",
      "Rapid Mobilization of 50+ Personnel Crews",
      "Regulatory Permits & Inter-Agency Coordination"
    ],
    keyMetrics: [
      { label: "Crew Logistics", value: "50+ Personnel" },
      { label: "Warehouse Turnaround", value: "100% FIFO" },
      { label: "Campaigns Executed", value: "5+ Major Brands" },
      { label: "Safety & Compliance", value: "100% Permitted" }
    ],
    targetPositions: "Operations & Logistics Manager • Warehouse Operations Manager • Field Logistics Lead • Staging Director",
    recommendedCvTitle: "Logistics Operations CV",
    cvFileNamePdf: "./cv/Mahmoud_Lotfy_CV_Logistics_Operations.pdf"
  },
  {
    id: "events-conferences",
    number: "07",
    title: "Events & Medical Conferences",
    subtitle: "Medical Congresses, Institutional PR & High-Acuity Audience Staging",
    pitch: "Directed and organized 20+ premier national and international medical and academic conferences (Cairo Derma, Vascular Surgery Annual Congress, TEDx Zagazig). Combines high-level protocol diplomacy with meticulous staging, VIP hospitality, and sponsor coordination.",
    focusAreas: [
      "Medical & Academic Congress Direction",
      "International VIP Speaker Protocol & Logistics",
      "TEDx Licensing, Curation & Stage Execution",
      "Sponsorship Acquisition & Corporate Partnerships",
      "Large-Scale Crowd Logistics (up to 2,000+ Attendees)"
    ],
    keyMetrics: [
      { label: "Conferences Directed", value: "20+ Congresses" },
      { label: "Medical Delegates", value: "500+ Specialists" },
      { label: "Job Fair Scale", value: "2,000+ Job Seekers" },
      { label: "Corporate Partners", value: "30+ Sponsors" }
    ],
    targetPositions: "Events Director • Public Relations Manager • Conference Director • Strategic Communications Lead",
    recommendedCvTitle: "Events & Communications CV",
    cvFileNamePdf: "./cv/Mahmoud_Lotfy_CV_Events_Conferences.pdf"
  },
  {
    id: "digital-transformation",
    number: "08",
    title: "Digital Transformation / Operations Analytics",
    subtitle: "Operational Problem Solving Through Technology — 4 Platforms, EGP 0 Budget",
    pitch: "Technology as an operational enabler: built 4 custom operational applications and 6 advanced Excel/Sheets modules from scratch on an external software budget of EGP 0. Designed for practical frontline adoption by clinicians and administrative staff.",
    focusAreas: [
      "Operational Problem Solving Through Technology",
      "Custom Enterprise Web Applications (React, TypeScript, SQLite)",
      "Barcode Scanner Integration & Inventory APIs",
      "Advanced Excel/Sheets Analytical Engines",
      "Decision Support & Executive Dashboards"
    ],
    keyMetrics: [
      { label: "Software Budget", value: "EGP 0" },
      { label: "Operational Platforms", value: "4 Systems" },
      { label: "Analytical Models", value: "6 Engines" },
      { label: "Adoption Rate", value: "100% Frontline" }
    ],
    targetPositions: "Digital Transformation Lead • Operations Analytics Manager • Systems & Process Architect • Business Systems Lead",
    recommendedCvTitle: "Executive General CV",
    cvFileNamePdf: "./cv/Mahmoud_Lotfy_CV_Executive_General.pdf"
  },
  {
    id: "creative-media",
    number: "09",
    title: "Creative / Media / Production",
    subtitle: "High-Budget Commercial Film Production Logistics & Location Direction",
    pitch: "4 yrs 7 mos (2014–Jul 2018; broader creative direction spanning 2014–2019) across 16+ commercial television, program, documentary, and film sets (Vodafone, Almarai, Cairo Festival City, Huawei G8, Jumia, Sudocrem, Beit El Zakah, Rowad Al-Amaal, The Mist). Operating as Assistant Production Manager, Assistant Director, and Location Manager under extreme time sensitivity and financial penalties.",
    focusAreas: [
      "Commercial Television & Film Logistics",
      "Crew Coordination & Daily Call Sheets (50+ Crew)",
      "Location Permitting & Municipal Diplomacy",
      "Creative Direction as an Operational Capability",
      "Rapid Crisis Resolution on Active Film Sets"
    ],
    keyMetrics: [
      { label: "Years in Production", value: "5 Years (2014–2019)" },
      { label: "Crew Scale", value: "50+ Personnel" },
      { label: "Named Commercials", value: "8+ Major Brands" },
      { label: "Schedule Delivery", value: "100% On-Time" }
    ],
    targetPositions: "Production Manager • Location Manager • Creative Operations Lead • Commercial Project Director",
    recommendedCvTitle: "Events & Communications CV",
    cvFileNamePdf: "./cv/Mahmoud_Lotfy_CV_Events_Conferences.pdf"
  }
];
