export interface IdentityData {
  name: string;
  titles: string[];
  headline: string;
  valueProposition: string;
  executiveSummary: string;
  contact: {
    email: string;
    phone: string;
    phoneFormatted: string;
    linkedin: string;
    linkedinUrl: string;
    github: string;
    githubUrl: string;
    locationCurrent: string;
    locationOrigin: string;
    mobility: string;
    availability: string;
  };
}

export const identityData: IdentityData = {
  name: "MAHMOUD MOHAMED LOTFY",
  titles: [
    "Healthcare Operations",
    "Supply Chain Management",
    "Strategic Procurement",
    "Business Operations",
    "Events & Conferences"
  ],
  headline: "A Cross-Functional Operations Leader Who Turns Complex Operations Into Measurable Systems",
  valueProposition: "I transform complex, multi-stakeholder operations into structured, measurable, and repeatable systems—delivering financial turnarounds, supply chain reliability, and operational governance across healthcare and enterprise environments.",
  executiveSummary: "Over 15+ years of multi-sector professional experience (including 5+ years in high-acuity healthcare operations leadership), I have transformed complex operational environments into measurable, controlled, and repeatable operating systems. Across 36 consecutive months (FY 2023–2025) leading the Cardiac Catheterization Unit at Al-Obour Hospital (2,160 audited cardiology cases; 90–140 procedures/month operational range), I delivered EGP 43.54M cumulative revenue and EGP 14.12M net profit (32.44% net margin), growing annual net profit by +53.3% (EGP 3.62M → EGP 4.96M → EGP 5.55M; +23.8% CAGR) and revenue by +62.8% (+27.6% CAGR) while absorbing +67.4% cumulative direct cost inflation (+56.3% YoY profit to EGP 2,978,995 in H1 2025 multi-category audit). Pioneering 'The Third Factor' decision model (Consumption Rates + Reorder Points + Market Conditions), I maintained 100% stock availability on 100% imported consumables with zero supply-failure cancellations across 36+ consecutive months and built 4 custom internal platforms on zero external software budget.",
  contact: {
    email: "m.m.lotfy.88@gmail.com",
    phone: "+20 155 816 6440",
    phoneFormatted: "+20 155 816 6440",
    linkedin: "linkedin.com/in/mmlotfy",
    linkedinUrl: "https://www.linkedin.com/in/mmlotfy",
    github: "github.com/MLotfy88",
    githubUrl: "https://github.com/MLotfy88",
    locationCurrent: "Alexandria, Egypt",
    locationOrigin: "Zagazig, Sharkia, Egypt",
    mobility: "Available for: Cairo • Alexandria • Sharkia, Egypt",
    availability: "Immediate Start Available"
  }
};
