import {
  Boxes,
  ClipboardList,
  Globe2,
  Handshake,
  ShieldCheck,
  Sprout,
  UsersRound,
  Wheat,
  type LucideIcon,
} from "lucide-react";

export type ExpertiseArea = {
  title: string;
  description: string;
  items: string[];
  icon: LucideIcon;
};

export const expertiseAreas: ExpertiseArea[] = [
  {
    title: "Procurement Planning & Tender Management",
    description:
      "Planning and tender management that align institutional needs with sound strategy and defensible processes.",
    items: [
      "Annual procurement plans",
      "Tender preparation & management",
      "Procurement strategy",
      "Procurement documentation",
    ],
    icon: ClipboardList,
  },
  {
    title: "Procurement Governance, Compliance & Accountability",
    description:
      "Governance that keeps procurement documented, defensible and accountable to regulatory standards.",
    items: [
      "Procurement procedures",
      "Regulatory compliance",
      "Statutory reporting",
      "Transparency & accountability",
    ],
    icon: ShieldCheck,
  },
  {
    title: "Supplier & Contract Management",
    description:
      "Supplier relationships and contract oversight built on fairness, diligence and consistent performance.",
    items: [
      "Supplier sourcing & evaluation",
      "Contract negotiations & relationships",
      "Procurement & bidding processes",
      "Contract oversight & documentation",
    ],
    icon: Handshake,
  },
  {
    title: "Donor-Funded Procurement & Project Implementation",
    description:
      "Practical procurement support for World Bank-funded programmes, applied within international governance and accountability requirements.",
    items: [
      "World Bank procurement guidelines",
      "KCSAP & NAVCDP implementation support",
      "Procurement planning & documentation",
      "International funding requirements",
    ],
    icon: Globe2,
  },
  {
    title: "Inventory, Stores & Asset Management",
    description:
      "Disciplined stewardship of stores, warehouses and institutional assets.",
    items: [
      "Inventory control",
      "Warehousing & stores",
      "Disposal of obsolete assets",
    ],
    icon: Boxes,
  },
  {
    title: "Institutional Leadership & Administration",
    description:
      "Team leadership and institutional coordination grounded in clarity and accountability.",
    items: [
      "Team supervision",
      "Institutional coordination",
      "Operational management",
    ],
    icon: UsersRound,
  },
];

export type ExperienceEntry = {
  id: string;
  role: string;
  organisation: string;
  location?: string;
  period: string;
  current?: boolean;
  responsibilities: string[];
};

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "principal-supply-chain-officer",
    role: "Principal Supply Chain Management Officer",
    organisation: "County Government of Nyandarua",
    period: "October 2025 – Present",
    current: true,
    responsibilities: [
      "Developing and implementing procurement policies, procedures and annual procurement plans.",
      "Sourcing suppliers and managing supplier relationships.",
      "Negotiating contracts and assessing supplier performance.",
      "Managing inventory, warehousing and inventory control.",
      "Preparing tender documents and managing bidding processes.",
      "Providing professional opinions to Tender Committees.",
      "Ensuring compliance with legal standards.",
      "Preparing statutory reports and supervising disposal of obsolete assets.",
      "Supervising supply chain teams and reviewing departmental requirements.",
    ],
  },
  {
    id: "chief-supply-chain-officer",
    role: "Chief Supply Chain Management Officer",
    organisation: "County Government of Nyandarua",
    period: "October 2020 – October 2025",
    responsibilities: [
      "Formulating and implementing supply chain management procedures.",
      "Planning departmental supply chain activities.",
      "Conducting market surveys and research.",
      "Coordinating procurement planning.",
      "Maintaining inventory and stock control.",
      "Overseeing disposal of unserviceable stores.",
      "Implementing procurement strategies.",
      "Maintaining supplier relationships.",
      "Identifying bottlenecks and implementing solutions.",
    ],
  },
  {
    id: "school-administrator",
    role: "School Administrator",
    organisation: "Janet School, Ol Kalou",
    period: "January 2013 – August 2015",
    responsibilities: [
      "Managing day-to-day school operations.",
      "Coordinating staff and performance.",
      "Liaising with government offices.",
      "Procuring school supplies.",
    ],
  },
  {
    id: "purchasing-assistant",
    role: "Purchasing Assistant",
    organisation: "Steel Structures Limited",
    period: "February 2009 – February 2010",
    responsibilities: [
      "Supplier follow-ups and order tracking.",
      "Maintaining purchasing records.",
      "Conducting market surveys.",
      "Supplier evaluations.",
      "Coordinating with stores and warehouses.",
    ],
  },
  {
    id: "personal-assistant-director",
    role: "Personal Assistant to the Director",
    organisation: "Steel Structures Limited",
    period: "January 2007 – January 2009",
    responsibilities: [
      "Drafting and proofreading correspondence.",
      "Managing executive diaries.",
      "Coordinating between departments and directors.",
      "Organising travel and accommodation.",
      "Supervising junior administrative staff.",
      "Managing meetings and office documentation.",
    ],
  },
  {
    id: "administrative-assistant",
    role: "Administrative Assistant",
    organisation: "Apparels Trading Company (EPZ)",
    period: "October 2003 – November 2006",
    responsibilities: [
      "Managing administrative schedules.",
      "Organising travel and logistics.",
      "Providing secretarial support.",
      "Managing office stationery.",
      "Coordinating outgoing correspondence.",
      "Supervising subordinate staff.",
    ],
  },
];

export type DevelopmentProject = {
  id: string;
  name: string;
  shortName: string;
  organisation: string;
  funding: string;
  status?: string;
  summary: string;
  contributions: string[];
  value?: string;
  valueNote?: string;
  icon: LucideIcon;
};

export const developmentProjects: DevelopmentProject[] = [
  {
    id: "kcsap",
    name: "Kenya Climate Smart Agriculture Project",
    shortName: "KCSAP",
    organisation: "County Government of Nyandarua",
    funding: "World Bank",
    summary:
      "Procurement support within a World Bank-funded climate-smart agriculture programme in Nyandarua County.",
    contributions: [
      "Participated in the implementation of the Kenya Climate Smart Agriculture Project in Nyandarua County.",
      "Gained practical experience handling procurement processes under World Bank-funded project arrangements.",
      "Applied World Bank procurement guidelines and procedures in support of project implementation.",
    ],
    icon: Sprout,
  },
  {
    id: "navcdp",
    name: "National Agricultural Value Chain Development Project",
    shortName: "NAVCDP",
    organisation: "County Government of Nyandarua",
    funding: "World Bank",
    status: "Ongoing",
    summary:
      "Current procurement contribution to a major World Bank-funded agricultural value chain programme.",
    contributions: [
      "Currently part of the team implementing the National Agricultural Value Chain Development Project.",
      "Participates in the implementation of a major World Bank-funded development programme.",
      "Applies World Bank procurement guidelines and procedures in project implementation.",
      "Works within the procurement and accountability requirements of a large-scale development project.",
    ],
    value: "KES 700 million",
    valueNote:
      "Approximate programme value — not funds personally managed.",
    icon: Wheat,
  },
];

export type FeaturedCredential = {
  title: string;
  institution: string;
  period: string;
  detail: string;
  tier: string;
};

export const featuredCredentials: FeaturedCredential[] = [
  {
    title: "MSc. Procurement and Contract Management",
    institution: "Jomo Kenyatta University of Agriculture and Technology",
    period: "2019 – June 2024",
    detail: "Master of Science",
    tier: "Postgraduate",
  },
  {
    title: "BBA. Procurement and Supply Chain Management",
    institution: "Kenya Methodist University",
    period: "2009 – 2012",
    detail: "Second Upper Division",
    tier: "Undergraduate",
  },
  {
    title: "Certified Procurement and Supply Professional (CPSP)",
    institution: "Kenya Institute of Supplies Examination Board",
    period: "December 2024 – April 2026",
    detail: "Diploma — Pass",
    tier: "Professional",
  },
];

export type AdditionalCredential = {
  title: string;
  institution: string;
  period: string;
  detail?: string;
};

export const additionalCredentials: AdditionalCredential[] = [
  {
    title:
      "Certificate in ACCA Financial Accounting Paper 1 and Business Law Paper 1",
    institution: "Strathmore College",
    period: "2000 – 2001",
  },
  {
    title: "Higher Diploma, Parts III and IV of IMIS",
    institution: "Strathmore College – Information Technology Centre",
    period: "1997 – 1998",
  },
  {
    title: "Diploma, Parts I and II of IMIS",
    institution: "Kenya School of Professional Studies",
    period: "January – December 1996",
    detail: "Pass with Merit",
  },
  {
    title: "IMIS Foundation Certificate",
    institution: "Kenya School of Professional Studies",
    period: "July – December 1995",
    detail: "Pass with Merit",
  },
  {
    title: "Kenya Certificate of Secondary Education (KCSE)",
    institution: "Vyulya Girls Secondary School",
    period: "1990 – 1994",
    detail: "C+",
  },
];

export type DevelopmentProgramme = {
  title: string;
  provider: string;
  note?: string;
};

export const developmentProgrammes: DevelopmentProgramme[] = [
  {
    title: "Strategic Leadership Development Programme",
    provider: "Kenya School of Government, Embu Campus",
  },
  {
    title: "Senior Management Course",
    provider: "Kenya School of Government, Embu Campus",
    note: "Pass with Merit",
  },
  {
    title: "Program Based Budgeting Course",
    provider: "USAID",
  },
  {
    title: "World Bank Procurement Principles and Procedures",
    provider: "Kenya Institute of Supplies Management (KISM)",
  },
  {
    title: "Public Procurement and Contract Management",
    provider:
      "Kenya Institute of Supplies Management (KISM) in conjunction with the World Bank",
  },
  {
    title: "Supply Chain Compliance, Audit, Investigations and Systems Review",
    provider: "Kenya Institute of Supplies Management (KISM)",
  },
  {
    title:
      "Practitioners Management Act 2007: Relevance to the Private and Public Sector",
    provider: "Kenya Institute of Supplies Management (KISM)",
  },
];

export type Membership = {
  label: string;
  title: string;
  body: string;
  metaLabel: string;
  metaValue: string;
};

export const memberships: Membership[] = [
  {
    label: "Professional body",
    title: "Kenya Institute of Supplies Management",
    body: "KISM professional membership, reflecting a sustained commitment to the standards of the supplies profession.",
    metaLabel: "Membership No.",
    metaValue: "71952",
  },
  {
    label: "Practising licence",
    title: "KISM Supplies Practitioner's Licence",
    body: "A practitioner's licence issued under the professional framework governing supply chain practice in Kenya.",
    metaLabel: "Issued by",
    metaValue: "KISM",
  },
  {
    label: "Professional body",
    title: "Kenya Institute of Supplies Examination Board",
    body: "KISEB membership recognising professional examination standing and continuing development.",
    metaLabel: "Membership No.",
    metaValue: "CPSP/05949",
  },
];

export const featuredSystem = {
  acronym: "STEP",
  name: "Systematic Tracking of Exchanges in Procurement",
  description:
    "Proficient in using the World Bank's STEP procurement system to support procurement processes and project implementation under World Bank-funded programmes.",
};

export const procurementCapabilities = [
  "World Bank procurement guidelines and procedures",
  "Procurement within internationally funded development projects",
  "Procurement planning and documentation",
  "Procurement governance, transparency and accountability",
];

export const systems = [
  "IFMIS — Integrated Financial Management Information System",
  "Microsoft Office Suite (Word, Excel, PowerPoint, Access)",
  "QuickBooks",
  "Internet-based procurement and administrative systems",
];

export const personalInterests = [
  { label: "Badminton", icon: "activity" },
  { label: "Music", icon: "music" },
  { label: "Travel", icon: "plane" },
  { label: "New experiences", icon: "compass" },
  { label: "Community service", icon: "heart" },
] as const;
