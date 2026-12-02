export interface EventItem {
  id: string;
  title: string;
  organization: string;
  location: string;
  year: string;
  role: string;
  scale: string;
  description: string;
  highlights: string[];
}

export interface NamedProductionItem {
  brand: string;
  campaign: string;
  years: string;
  roles: string[];
  scope: string;
  links?: { label: string; url: string }[];
}

export interface VentureItem {
  name: string;
  years: string;
  role: string;
  description: string;
  impact: string;
}

export const eventsData: EventItem[] = [
  {
    id: "vascular-surgery-2011",
    title: "Zagazig University Vascular Surgery Annual Conference",
    organization: "Faculty of Medicine — Zagazig University",
    location: "Zagazig, Egypt",
    year: "2011",
    role: "Organizer & PR Lead",
    scale: "250+ Vascular Surgeons & Medical Consultants",
    description: "Directed end-to-end scientific session logistics, protocol management, and VIP hospitality for the 7th annual surgical forum.",
    highlights: [
      "Coordinated academic session staging, audio-visual technical setups, and vendor exhibits",
      "Directed on-site registration and hospitality for 250+ specialized medical consultants",
      "Ensured zero schedule overruns across multiple simultaneous scientific tracks"
    ]
  },
  {
    id: "cairo-derma-2012",
    title: "Cairo Derma International Conference",
    organization: "Egyptian Dermatology Society / International Faculty",
    location: "Semiramis InterContinental Hotel, Cairo",
    year: "2012",
    role: "Head Organizer & Staging Lead",
    scale: "500+ International & Egyptian Dermatologists",
    description: "Directed full operational staging, international speaker protocol, and exhibition management at a 5-star venue for hundreds of global medical attendees.",
    highlights: [
      "Led venue operations, exhibition floor plan, and attendee registration desks",
      "Coordinated international VIP guest transfers and hotel accommodations",
      "Supervised technical staging, simultaneous translation booths, and live clinical workshops"
    ]
  },
  {
    id: "tedx-zagazig",
    title: "TEDx Zagazig (Inaugural Conference)",
    organization: "TEDx Program / Licensed Independently Organized Event",
    location: "Zagazig, Sharkia, Egypt",
    year: "2013 – 2014",
    role: "Co-Founder & Chief Operations Organizer",
    scale: "400+ Attendees, 12 Speakers, Global Webcast",
    description: "Brought the global TED platform to Sharkia Governorate for the first time. Directed full licensing, branding, speaker curation, media production, and stage execution.",
    highlights: [
      "Secured official TEDx licensing and ensured compliance with global brand guidelines",
      "Managed speaker curation, speech coaching, and multi-camera live video recording",
      "Led a 40+ member volunteer team across logistics, stage design, and attendee experience"
    ]
  },
  {
    id: "zu-job-fairs",
    title: "Zagazig University Job Fairs (1st & 2nd Editions)",
    organization: "Zagazig University Career Center",
    location: "Zagazig, Egypt",
    year: "2012 – 2013",
    role: "Co-Founder & PR Manager",
    scale: "2,000+ Job Seekers, 30+ Corporate Partners",
    description: "Established the university's premier recruitment forum connecting thousands of graduates with top national enterprises across banking, telecom, and FMCG.",
    highlights: [
      "Secured 30+ corporate sponsors and hiring partners across telecom, banking, and FMCG",
      "Engineered crowd flow and ticketing logistics for over 2,000 daily attendees",
      "Organized career preparation workshops and live corporate mock interviews"
    ]
  }
];

export const mediaProductionData = {
  overview: "Over 4 years 7 months (2014 – Jul 2018 freelance, with creative direction spanning 2014–2019) across commercial television, brand campaigns, documentary, and film, Mahmoud served as Assistant Production Manager (2014–Jul 2018), Assistant Director (2016–Jul 2018), and Location Manager (2016–2017) across 16+ shipped productions and 20+ published credits under strict time sensitivity and multi-unit budgets.",
  namedProductions: [
    { brand: "Vodafone Shared Services — Egyptian Crow", campaign: "Corporate & Commercial Campaign", years: "2016–2018", roles: ["Assistant Director", "Production Logistics"], scope: "Multi-version corporate commercial execution, set scheduling, and direction coordination.", links: [{ label: "Version 1", url: "https://www.youtube.com/watch?v=62VV4B3hi3Q" }, { label: "Version 2", url: "https://www.youtube.com/watch?v=uaAXtnBxgmg" }] },
    { brand: "Almarai Egypt (زبادي المراعي)", campaign: "Ramadan Television Commercial", years: "2017–2018", roles: ["Assistant Director", "Assistant Production Manager"], scope: "Ramadan hero TVC direction support, food-styling coordination, and studio timing.", links: [{ label: "Watch TVC", url: "https://www.facebook.com/AlmaraiEgypt/videos/1369460313108772/" }] },
    { brand: "Cairo Festival City", campaign: "Commercial & Destination Film", years: "2014–2018", roles: ["Assistant Production Manager", "Location Logistics"], scope: "Operational safety, commercial mall/public coordination, and overnight shooting.", links: [{ label: "Watch Video", url: "https://www.youtube.com/watch?v=knISXPhNv1U" }] },
    { brand: "Jumia Egypt", campaign: "Seller Growth Commercial", years: "2016–2018", roles: ["Assistant Director"], scope: "Fast-paced commercial production schedules, talent direction, and multi-scene execution.", links: [{ label: "Watch Video", url: "https://www.youtube.com/watch?v=a2tRJmaWVao" }] },
    { brand: "Rowad Al-Amaal (رواد الأعمال)", campaign: "Startup Documentary TV Series", years: "2017", roles: ["Assistant Production Manager"], scope: "Docu-series production across Egypt's startup ecosystem (Instabug, Flat6Labs, GrEEK Campus, RiseUp).", links: [{ label: "Instabug", url: "https://www.youtube.com/watch?v=GRYxCHBnsds" }, { label: "Flat6Labs", url: "https://www.youtube.com/watch?v=Y79p0adU4c0" }, { label: "GrEEK Campus", url: "https://www.youtube.com/watch?v=BdKlupJHc_4" }, { label: "RiseUp", url: "https://www.youtube.com/watch?v=FxfcvE7eoIQ" }] },
    { brand: "Clear Game of 7 (تحدي كلير S1 & S2)", campaign: "Football Activation & TV Series", years: "2015–2017", roles: ["Assistant Production Manager", "Set Logistics"], scope: "Multi-stage sports competition staging, public venue permits, and multi-camera production.", links: [{ label: "Season 1", url: "https://www.youtube.com/playlist?list=PL6z4Yn2WT6DtIL0fb7FNVFPUy0IRae-8K" }, { label: "Season 2", url: "https://www.youtube.com/watch?v=G2l4ENPON9E" }] },
    { brand: "Qomrah 2 (قُمرة 2 | #ناقص_40)", campaign: "Regional Media Production", years: "2017", roles: ["Assistant Director"], scope: "Multi-site shoot coordination, talent scheduling, and episode execution.", links: [{ label: "Watch Episode", url: "https://www.youtube.com/watch?v=Rm8BkMDx3QU" }] },
    { brand: "Sudocrem", campaign: "Healthcare Commercial Promo", years: "2015–2017", roles: ["Assistant Production Manager"], scope: "Healthcare product commercial staging, casting coordination, and studio schedule control.", links: [{ label: "Watch Promo", url: "https://vimeo.com/249947289" }] },
    { brand: "Beit El Zakah (بيت الزكاة)", campaign: "Institutional Impact Promo", years: "2015–2017", roles: ["Assistant Production Manager"], scope: "Field & studio production coordination and compassionate storytelling logistics.", links: [{ label: "Watch Promo", url: "https://vimeo.com/249953920" }] },
    { brand: "The Mist", campaign: "Narrative Short Movie", years: "2016–2017", roles: ["Assistant Production Manager"], scope: "Narrative short film crew budgeting, equipment transport, and on-set production operations.", links: [{ label: "Watch Film", url: "https://vimeo.com/249896876" }] },
    { brand: "Zkryat — Amr Diab Documentary", campaign: "Biographical Music Documentary", years: "2015–2017", roles: ["Assistant Production Manager"], scope: "Archival and interview shoot scheduling, crew logistics, and production support.", links: [{ label: "Watch Documentary", url: "https://vimeo.com/249889687" }] },
    { brand: "Bayoumi Effendi (بيومي أفندي — DMC)", campaign: "Television Feature Report", years: "2017", roles: ["Assistant Production Manager"], scope: "Broadcast talk-show field report production and DMC channel turnaround deadlines.", links: [{ label: "Watch Report", url: "https://vimeo.com/249947205" }] },
    { brand: "Nabi Al-Rahma Wal-Tasamuh (Hisham Abbas)", campaign: "Ramadan 2017 Music & TV Program", years: "2017", roles: ["Location Manager"], scope: "Location scouting, filming permits, and crowd/crew control for Ramadan 2017 TV broadcast.", links: [{ label: "Watch Video", url: "https://www.youtube.com/watch?v=Q7y3osreZrg" }] },
    { brand: "Mozee3 El-Sharea (أحمد رأفت)", campaign: "Street Reality Format (Te3rf Td7kny?)", years: "2016–2017", roles: ["Location Manager"], scope: "Live public street permits, crowd safety, and guerrilla location logistics.", links: [{ label: "Watch Episode", url: "https://www.youtube.com/watch?v=Z7fBvkNugCk" }] },
    { brand: "Huawei G8 & Mini Daesh TV Program", campaign: "Product Feature & Comedy Series", years: "2015–2017", roles: ["Assistant Production Manager"], scope: "Smartphone commercial feature filming (Huawei G8) and multi-episode TV set logistics (#ميني_داعش).", links: [{ label: "Mini Daesh Playlist", url: "https://www.youtube.com/playlist?list=PLx2EFu656F-Eth7Hzf1spjd2V8Nb0mjvm" }] }
  ]
};

export const venturesData: VentureItem[] = [
  {
    name: "Share Events & Marketing Services",
    years: "2013 – 2014",
    role: "Co-Founder & COO",
    description: "Event management, brand positioning, and conference operations agency serving corporate, healthcare, and educational clients.",
    impact: "Executed 10+ major regional corporate and public gatherings with high client satisfaction."
  },
  {
    name: "TEDx Zagazig",
    years: "2013 – 2014",
    role: "Co-Founder",
    description: "Brought the global TED platform to Sharkia governorate for the first time.",
    impact: "Hosted 400+ attendees and curated 12 live talks on innovation and social impact."
  },
  {
    name: "Share Human & Community Development",
    years: "2017 – 2020",
    role: "Founder & CEO",
    description: "Youth skills development, leadership training, and professional employability initiative.",
    impact: "Trained 500+ young professionals in project management, communication, and workplace readiness."
  },
  {
    name: "Karmasha",
    years: "2015 – 2016",
    role: "Co-Founder & Operations",
    description: "Creative stationery, branded notebook, and customized artistic merchandise venture.",
    impact: "Established direct local supply chain for paper, printing, and distribution across university campuses."
  },
  {
    name: "Frobe",
    years: "2022 – 2023",
    role: "Founder & Creator",
    description: "Direct-to-consumer e-commerce lifestyle apparel brand emphasizing modern minimalist aesthetics.",
    impact: "Managed digital branding, product prototyping, textile supplier negotiations, and online order fulfillment."
  },
  {
    name: "SIFE / Enactus Zagazig",
    years: "2008 – 2011",
    role: "Head of Public Relations",
    description: "International student organization fostering social entrepreneurship and community empowerment projects.",
    impact: "Led media coverage, sponsorship drives, and corporate presentations that advanced the university team to national finals."
  }
];
