// ============================================================
// Site content. Everything shown on the page comes from here.
// ============================================================

// Base URL helper for GitHub Pages (/nikhil/) and local development
export const getAssetUrl = (path: string): string => {
  const base = import.meta.env.BASE_URL || "/";
  const cleanPath = path.startsWith("/") ? path.slice(1) : path;
  const cleanBase = base.endsWith("/") ? base : `${base}/`;
  return `${cleanBase}${cleanPath}`;
};

export interface Screenshot {
  id: string;
  title: string;
  caption: string;
  src: string;
  card: string;
  width: number;
  height: number;
}

export interface Metric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  appUrl?: string;
  problem: string;
  before?: string[];
  solution: string;
  keyFeatures: string[];
  businessOutcome: string;
  impact?: string[];
  metrics: Metric[];
  technologies: string[];
  screenshots: Screenshot[];
}

export interface Experience {
  company: string;
  subtitle?: string;
  role: string;
  department: string;
  period: string;
  duration: string;
  location: string;
  current: boolean;
  achievements: string[];
}

const shot = (id: string, title: string, caption: string, width: number, height: number): Screenshot => ({
  id,
  title,
  caption,
  width,
  height,
  src: getAssetUrl(`projects/full/${id}.webp`),
  card: getAssetUrl(`projects/cards/${id}.webp`),
});

// ----------------------------------------------------------
// PROFILE
// ----------------------------------------------------------
export const profile = {
  name: "Nikhil Waradkar",
  roleTitle: "PPC · SCM · Order Fulfillment",
  headline: "I plan vehicle production, and I build the tools my planning team uses every shift.",
  intro:
    "Operations and PPC/SCM professional with 12+ years of hands-on automotive shopfloor and supply chain planning at Tata Motors and Rheinmetall Automotive. Alongside the planning work, I build Python pipelines, multi-file Excel automations and Streamlit web apps that remove repetitive manual data work and surface shopfloor bottlenecks before they stop a line.",
  location: "Pune, Maharashtra, India",
  email: "ngwaradkar@gmail.com",
  phone: "+91 86686 34502",
  phoneHref: "tel:+918668634502",
  linkedin: "https://www.linkedin.com/in/nikhil-waradkar-268705153/",
  github: "https://github.com/ngwaradkar",
  heroMetrics: [
    { value: "3.5 h → <10 s", label: "Daily reporting, manual collation to one click" },
    { value: "980+", label: "Plant float vehicles tracked in one workflow" },
    { value: "10", label: "Data sources consolidated with no copy-paste" },
    { value: "13", label: "Production lines on a finite-capacity schedule" },
  ] as Metric[],
  award: {
    title: "Excellence in Digital Transformation Using AI",
    date: "February 2026",
    description:
      "Awarded for leading the move from manual PPC/SCM spreadsheet reporting to automated, Python-driven workflows and real-time Streamlit analytics.",
  },
};

// ----------------------------------------------------------
// PROJECTS
// ----------------------------------------------------------
export const projects: Project[] = [
  {
    id: "vin-generation-dashboard",
    number: "01",
    title: "Automotive VIN Allocation & PPC Operations Center",
    tagline: "Live Painted Body Storage (PBS) allocation and real-time shortage engine for TCF1 and TCF2 assembly tracks.",
    appUrl: "plantest.streamlit.app",
    problem:
      "Scheduling vehicle drops onto assembly lines without real-time component stock verification causes line starvation, buffer track congestion, and expensive shopfloor rework.",
    before: [
      "3.5 hours of manual spreadsheet collation every morning",
      "10 separate Excel files opened, filtered, and copy-pasted manually",
      "Frequent #N/A formula breakages and undetected vehicle code mismatches",
      "Delayed visibility into critical cockpit and wiring shortages",
    ],
    solution:
      "An interactive Streamlit operations center with 10-channel data upload, a FIFO clear-to-build allocation engine, live shortage alerts, hour-by-hour drop tracking, and automated Telegram broadcasts.",
    keyFeatures: [
      "10-channel automated data synchronization",
      "Shop-wise daily production summary (Dropping, Paint Lifting, T60/T40 counts)",
      "Model-wise production matrix across TCF1 & TCF2 lines",
      "Engine & battery requirement FIFO clear-to-build calculator",
      "Automated BOM validation alerting on missing vehicle codes",
      "15-minute scheduled Telegram report dispatcher",
    ],
    businessOutcome:
      "Replaced 3.5 hours of daily manual spreadsheet collation with a sub-10-second automated refresh cycle, giving deterministic visibility across 980+ plant float vehicles.",
    impact: [
      "~3.5 hours/day recovered for PPC and shopfloor planners",
      "Eliminated vehicle sequencing mismatches and assembly line starvation",
      "Faster, data-backed shift production decisions across plant management",
    ],
    metrics: [
      { label: "Runtime", value: "3.5 h → <10 s" },
      { label: "Data channels", value: "10 ingested" },
      { label: "Plant float", value: "980+ vehicles" },
      { label: "BOM validation", value: "100% audited" },
    ],
    technologies: ["Python", "Streamlit", "Pandas", "NumPy", "OpenPyXL", "Matplotlib"],
    screenshots: [
      shot("vin_dashboard_main", "Main Operations Center", "Plant production summary, model-wise matrix, hourly drop tracking and engine clearances", 1920, 7420),
      shot("vin_dashboard_shortage", "Cockpit & Wiring Shortage Matrix", "Component availability tracker with 6:30 AM shift clearance exceed alerts", 1920, 4047),
      shot("vin_dashboard_float_search", "Total Float Details & Cab Search", "Real-time WIP vehicle search with quality hold isolation and blocking reasons", 1920, 1749),
      shot("vin_dashboard_telegram", "Automated Telegram Dispatcher", "15-minute shift broadcasts with live production and shortage metrics", 1920, 2612),
    ],
  },
  {
    id: "datewise-planning",
    number: "02",
    title: "13-Line Finite Capacity Production Scheduling Engine",
    tagline: "Capacity-aware multi-line scheduler with major/minor setup loss deductions and holiday calendars.",
    appUrl: "weekly.streamlit.app",
    problem:
      "Manual day-wise scheduling across 13 manufacturing lines did not account for setup changeovers (Major: 240 min, Minor: 60 min), variable daily capacities, or plant holiday calendars, which led to frequent line overbooking.",
    before: [
      "2.5 hours of manual multi-tab Excel calculations every week",
      "Line overbooking due to uncalculated 240-min / 60-min changeover losses",
      "Manual checking of plant holiday calendars and Sunday rollovers",
      "Static spreadsheets with fragile links prone to calculation errors",
    ],
    solution:
      "A capacity-aware Python scheduling engine with automatic setup time deductions, sequential multi-day backlog rollover, plant holiday skips, and export of the official PRH.F.46.00 Excel report.",
    keyFeatures: [
      "Finite capacity scheduling across 13 lines (Arjun 1–12 and AutoLine)",
      "Weekly and monthly planning modes",
      "Setup loss deduction: 240 min major / 60 min minor",
      "1,320 min/day operating budget with line-specific throughput limits",
      "Automatic Sunday and plant holiday skips",
    ],
    businessOutcome:
      "Replaced manual multi-tab calculation with a one-click planner that holds 100% capacity adherence across 13 lines without overbooking.",
    impact: [
      "Eliminated plant capacity overbooking and unplanned line overtime",
      "Saved 10+ hours per month of senior planning time",
      "Standardized production schedules across plant teams",
    ],
    metrics: [
      { label: "Lines scheduled", value: "13" },
      { label: "Daily budget", value: "1,320 min" },
      { label: "Setup logic", value: "240 / 60 min" },
      { label: "Output", value: "PRH.F.46.00 report" },
    ],
    technologies: ["Python", "Streamlit", "Pandas", "NumPy", "XlsxWriter", "OpenPyXL", "ReportLab"],
    screenshots: [
      shot("datewise_planning_main", "Weekly Planning & Line Capacities", "Finite capacity configuration for 13 manufacturing lines, holiday calendar and template download", 1920, 1738),
    ],
  },
  {
    id: "shortage-float-tracker",
    number: "03",
    title: "Real-Time Critical Part Shortage & Shift Reset Portal",
    tagline: "Component bottleneck monitor across PBS, Sealant and Total Paint Float.",
    appUrl: "plantest.streamlit.app",
    problem:
      "Manual tracking of high-value vehicle sub-assemblies across shift transitions led to unspotted shortages and emergency assembly line stoppages.",
    before: [
      "Manual cross-referencing of 126 cockpits and 59 wiring harnesses",
      "Shift handover lag leading to surprise part deficits on assembly tracks",
      "Repetitive daily compilation of paint float reports (.xlsb)",
      "No visual indicator for parts exceeding shift clearance thresholds",
    ],
    solution:
      "An automated 6-tab Streamlit dashboard computing PBS float, Sealant float and Total Float component shortages, with an automatic 6:30 AM IST shift reset.",
    keyFeatures: [
      "6 analysis tabs with live category filtering",
      "Automated 6:30 AM IST shift reset and stock clearance baseline",
      "Component-level tracking: 126 cockpits, 59 wiring harnesses",
      "Multi-format file parsing (.xlsb, .xlsx, HTML-as-XLS)",
      "Excel workbook and table image exports",
    ],
    businessOutcome:
      "Gives production planning and logistics teams clarity on component bottlenecks before bodies enter the final assembly tracks.",
    impact: [
      "Prevented assembly line stoppages from unspotted shortages",
      "Cut the morning shortage review meeting from 45 min to 10 min",
      "Enabled vendor expediting hours ahead of assembly drops",
    ],
    metrics: [
      { label: "Critical streams", value: "4" },
      { label: "Cockpits monitored", value: "126 part numbers" },
      { label: "Wiring monitored", value: "59 part numbers" },
      { label: "Shift reset", value: "6:30 AM, automatic" },
    ],
    technologies: ["Python", "Streamlit", "Pandas", "NumPy", "OpenPyXL", "pyxlsb"],
    screenshots: [
      shot("float_reports_portal_main", "TCF Float Vehicle Summary Report", "Upload today's and the last 3 days' float reports to generate the float vehicle summary", 1920, 1430),
      shot("vin_dashboard_shortage", "Cockpit & Wiring Shortage Matrix", "Shortage calculation across PBS, Sealant and Total Float", 1920, 4047),
    ],
  },
  {
    id: "vin-production-plan",
    number: "04",
    title: "Multi-Day Rolling Sequence & Variant Constraint Optimizer",
    tagline: "Rolling sequence balancer for multi-model assembly lines: TCF 1 (Punch EV / Petrol) and TCF 2 (Harrier / Safari).",
    appUrl: "vinplan.streamlit.app",
    problem:
      "Balancing multi-day production schedules across BIW, Paint Shop and TCF assembly lines while respecting variant constraints (EV, CNG, TGDI Petrol, Diesel) is not workable by hand.",
    solution:
      "A 3–4 day rolling planning engine that prioritizes vehicle float by source (Paint Floor → WIP BIW → BIW Plan → next 3 days BIW) and calculates powertrain quota limits.",
    keyFeatures: [
      "3–4 day rolling planning horizon with automatic capacity packing",
      "Multi-stage float matching (Paint Floor, WIP in BIW, Loaded Plan, 3-day BIW)",
      "Powertrain variant constraints (Punch EV, Punch CNG, Harrier EV, Safari Diesel)",
      "Automatic target shortage and production remark detection",
    ],
    businessOutcome:
      "Deterministic multi-day line allocation across 10 vehicle models, preventing line starvation and removing manual sequencing errors.",
    metrics: [
      { label: "Horizon", value: "3–4 rolling days" },
      { label: "Inputs", value: "10 files" },
      { label: "Assembly tracks", value: "2" },
      { label: "Constraint match", value: "100%" },
    ],
    technologies: ["Python", "Streamlit", "Pandas", "NumPy", "OpenPyXL"],
    screenshots: [
      shot("vin_production_plan_main", "Sequence Optimizer & Capacity Control", "10-channel file upload, shift production targets and daily capacity limits", 1920, 7707),
    ],
  },
  {
    id: "paint-aging-analytics",
    number: "05",
    title: "Paint Shop Multi-Stage WIP Aging Analytics",
    tagline: "WIP aging engine from Body-in-White through Paint Treatment to Painted Body Storage, with holiday logic and quality hold isolation.",
    appUrl: "tmlage.streamlit.app",
    problem:
      "Vehicle bodies lingering in paint buffers due to quality holds or delays cause aging penalties, but tracking residence time manually across shifts is inaccurate.",
    solution:
      "An analytics app that buckets vehicles into standard aging intervals (1d, 2–3d, 4–7d, 8–10d, 11–15d, >15d), excludes plant holidays, and isolates quality hold causes.",
    keyFeatures: [
      "Multi-stage WIP visibility (BIW → PT → PBS)",
      "Holiday exclusion: working days vs calendar days",
      "Colour-coded aging severity tables",
      "Hold cab root-cause isolation and supervisor attribution",
    ],
    businessOutcome:
      "Lets paint shop managers pinpoint aging bottlenecks and prioritize long-standing cabs for line processing.",
    metrics: [
      { label: "WIP stages", value: "3" },
      { label: "Aging buckets", value: "6" },
      { label: "Excel reports", value: "3 workbooks" },
      { label: "Buffer audit", value: "100%" },
    ],
    technologies: ["Python", "Streamlit", "Pandas", "OpenPyXL"],
    screenshots: [
      shot("paint_aging_main", "Paint Aging Summary & Breakdown", "WIP aging across BIW→PT (130), PT→PBS (192), PBS (15) and Hold Cabs (19)", 1920, 2860),
    ],
  },
  {
    id: "shiftwise-planner",
    number: "06",
    title: "ShiftWise Waterfall Production Planner",
    tagline: "1-day waterfall production planner for high-speed lines.",
    appUrl: "shiftwise-planner.streamlit.app",
    problem:
      "Sequencing daily part orders across high-speed manufacturing lines while balancing shift capacity and setup overhead is prone to manual spreadsheet errors.",
    solution:
      "A waterfall allocation engine that fills shift capacities in sequence from parts-per-minute line rates and deducts setup time overheads automatically.",
    keyFeatures: [
      "Waterfall allocation across 3 operating shifts",
      "Line cycle time from parts per minute (PPM)",
      "Setup overhead deduction for major and minor changeovers",
      "Built-in plan vs actuals tracking dashboard",
    ],
    businessOutcome: "Removed manual calculation errors and produces balanced shift allocations in seconds.",
    metrics: [
      { label: "Shifts", value: "3" },
      { label: "Lines", value: "13 high-speed" },
      { label: "Logic", value: "Waterfall, PPM" },
      { label: "Tracking", value: "Plan vs actuals" },
    ],
    technologies: ["Python", "Streamlit", "Pandas", "XlsxWriter"],
    screenshots: [
      shot("shiftwise_planner_main", "Waterfall Production Planner", "Line rates (PPM), template download and performance tracking", 1920, 1980),
    ],
  },
];

// ----------------------------------------------------------
// EXPERIENCE
// ----------------------------------------------------------
export const experience: Experience[] = [
  {
    company: "Tata Motors Passenger Vehicle Ltd",
    role: "SCM / PPC / Order Fulfillment Professional",
    department: "Production Planning & Control / Supply Chain",
    period: "Current role",
    duration: "",
    location: "Pune, India",
    current: true,
    achievements: [
      "Managing end-to-end supply chain planning, aggregate vehicle sequencing, and order fulfillment across TCF assembly tracks",
      "Developing Python automation and Streamlit operational dashboards for real-time shopfloor visibility",
      "Built 10-channel data synchronization that takes shift reporting from hours to seconds",
      "Working with BIW, Paint Shop and TCF teams to eliminate component shortages and prevent line starvation",
    ],
  },
  {
    company: "Rheinmetall Automotive India Pvt Ltd",
    subtitle: "BU Bearings (formerly KSPG Automotive)",
    role: "Assistant Manager – Production Planning & Control",
    department: "PPC",
    period: "May 2018 – Apr 2026",
    duration: "~8 years",
    location: "Pune, India",
    current: false,
    achievements: [
      "Developed and managed Master Production Schedules (MPS) aligning sales forecasts with plant capacity",
      "Analyzed raw material requirements and ran regular MRP in SAP PP/MM with supplier coordination",
      "Tracked material movement in SAP (transfers, issues, receipts) for 99%+ inventory accuracy",
      "Formulated inventory strategies that reduced excess stock and increased turnover ratio",
      "Led PPC automation with AI-driven scheduling models for daily, weekly and monthly planning",
      "Built a Plan vs Actual dashboard to monitor production variances and line bottlenecks",
      "Awarded for Excellence in Digital Transformation Using AI (Feb 2026)",
    ],
  },
  {
    company: "Tata Motors",
    role: "Senior Associate – PPC Department",
    department: "Production Planning & Control",
    period: "Jun 2014 – Apr 2018",
    duration: "~4 years",
    location: "Pune, India",
    current: false,
    achievements: [
      "Established shopfloor production plans from sales data with 100% schedule adherence",
      "Managed daily aggregate sequencing for Xenon Trim, Chassis and Final (TCF) lines",
      "Monitored TCF line constraints and gave real-time feedback for trim-to-rollout flow",
      "Partnered with Production, Quality and Logistics to remove line bottlenecks and ensure on-time dispatch",
      "Operated SAP IPMS and aggregate scanning systems across shifts",
      "Followed up with suppliers and made on-site vendor visits to resolve critical part shortages",
    ],
  },
];

// ----------------------------------------------------------
// EDUCATION, CERTIFICATION, SKILLS
// ----------------------------------------------------------
export const education = [
  { degree: "BBA – Specialization in IT", institution: "", period: "" },
  { degree: "Diploma in Mechanical Engineering", institution: "RMCET, Ratnagiri", period: "2010 – 2013" },
];

export const certifications = [
  { name: "SAP PP / MM", institution: "Pune Institute of SAP", period: "2019" },
];

export const skills: Record<string, string[]> = {
  "Planning & supply chain": [
    "Production Planning & Control (PPC)",
    "Supply Chain Management (SCM)",
    "Master Production Schedule (MPS)",
    "Material Requirement Planning (MRP)",
    "Inventory management & turnover",
    "Order fulfillment & tracking",
    "Finite capacity planning & line balancing",
    "FIFO clear-to-build allocation",
  ],
  "ERP & plant systems": [
    "SAP PP (Production Planning)",
    "SAP MM (Materials Management)",
    "SAP IPMS",
    "MES / shopfloor float systems",
  ],
  "Python & data": [
    "Python 3",
    "Pandas",
    "NumPy",
    "OpenPyXL",
    "XlsxWriter",
    "pyxlsb",
    "ReportLab (PDF)",
    "Multi-workbook data pipelines",
  ],
  "Dashboards & reporting": [
    "Streamlit",
    "Matplotlib",
    "Plan vs actual analytics",
    "Multi-stage WIP aging analytics",
    "Telegram bot report dispatch",
  ],
};
