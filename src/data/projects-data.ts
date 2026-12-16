export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  category:
    | "Healthcare & Labs"
    | "Restaurant & Retail POS"
    | "Real Estate";
  categories: string;
  image: string;
  galleryImages: [string, string];
  client: string;
  year: string;
  timeline: string;
  liveUrl: string;
  summary: string;
  overview: string;
  challenge: string;
  solution: string;
  result: string;
  deliverables: string[];
  techStack: string[];
}

const project_data: ProjectItem[] = [
  {
    id: 1,
    slug: "hms-hospital-management",
    title: "HMS — Hospital Management Software",
    category: "Healthcare & Labs",
    categories: "Healthcare & Labs",
    image: "/assets/img/elaf/portal-hms.jpg",
    galleryImages: [
      "/assets/img/elaf/portal-hms.jpg",
      "/assets/img/elaf/portal-labsync.jpg",
    ],
    client: "Elaf Software · Healthcare Suite",
    year: "2026",
    timeline: "Production Portal",
    liveUrl: "https://hms.elafsoftware.tech/",
    summary:
      "End-to-end Hospital Management Software covering patient registration, OPD queues, doctor scheduling, pharmacy, laboratory, and billing.",
    overview:
      "HMS unifies front-desk reception, outpatient queues, physician consultations, inpatient wards, pharmacy dispensing, diagnostic lab orders, and hospital billing into one fast operational portal.",
    challenge:
      "Clinics and hospitals relying on disconnected registers and legacy tools struggle with long OPD waiting times, misplaced patient files, and unbilled pharmacy or lab charges.",
    solution:
      "We engineered a role-based Hospital Management portal with live OPD queue tracking, centralized electronic patient records, integrated pharmacy and lab billing, and real-time administrative analytics.",
    result:
      "Streamlined reception-to-discharge hospital operations with accurate department-level billing and instant access to patient history.",
    deliverables: [
      "Patient Registration & OPD Queue Console",
      "Doctor Scheduling & Ward Management",
      "Integrated Pharmacy & Lab Billing",
      "Role-Based Admin & Revenue Dashboard",
    ],
    techStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Cloud"],
  },
  {
    id: 2,
    slug: "labsync-laboratory-lis",
    title: "LabSync — Laboratory Management System",
    category: "Healthcare & Labs",
    categories: "Healthcare & Labs",
    image: "/assets/img/elaf/portal-labsync.jpg",
    galleryImages: [
      "/assets/img/elaf/portal-labsync.jpg",
      "/assets/img/elaf/portal-hms.jpg",
    ],
    client: "Shifa Diagnostic Laboratory",
    year: "2026",
    timeline: "Production Portal",
    liveUrl: "https://lab-sync-fawn.vercel.app/",
    summary:
      "Diagnostic Laboratory Information System (LIS) with role-based access, sample tracking, test result entry, and digital patient reporting.",
    overview:
      "LabSync LIS digitizes diagnostic laboratory workflows from patient sample collection and barcode tracking to pathologist verification and printable test reports.",
    challenge:
      "Manual test logs and fragmented reporting workflows create bottlenecks between reception, lab technicians, and pathologists, delaying patient diagnostics.",
    solution:
      "We built a dedicated LIS portal featuring a streamlined role selector for receptionists, technicians, and pathologists, structured test parameter templates, and real-time sample status tracking.",
    result:
      "Accelerated lab report turnaround while keeping every sample, test entry, and sign-off auditable in one unified portal.",
    deliverables: [
      "Role-Based LIS Login & Access Control",
      "Sample Collection & Status Tracking",
      "Diagnostic Test & Reference Range Engine",
      "Lab Analytics & Report Dispatch",
    ],
    techStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Vercel"],
  },
  {
    id: 3,
    slug: "dineflow-restaurant-pos",
    title: "DineFlow — Restaurant POS & Management",
    category: "Restaurant & Retail POS",
    categories: "Restaurant & Retail POS",
    image: "/assets/img/elaf/portal-dineflow.jpg",
    galleryImages: [
      "/assets/img/elaf/portal-dineflow.jpg",
      "/assets/img/elaf/portal-carrypos.jpg",
    ],
    client: "DineFlow Hospitality",
    year: "2026",
    timeline: "Production Portal",
    liveUrl: "https://dineflow-omega-one.vercel.app/",
    summary:
      "Fast browser-based Restaurant POS for visual menu ordering, table billing, thermal receipt printing, and daily sales tracking.",
    overview:
      "DineFlow simplifies restaurant floor and counter operations with a touch-friendly menu interface, instant order modifications, thermal receipt output, and live shift summaries.",
    challenge:
      "High-volume restaurants and cafes need quick order entry during peak hours without complex training or sluggish legacy POS hardware.",
    solution:
      "We designed a clean web-based Restaurant POS with visual item grids, one-tap quantity adjustments, integrated thermal receipt printing, and role-secured cashier logins.",
    result:
      "Faster counter checkout, fewer order errors, and clear daily sales visibility for restaurant managers.",
    deliverables: [
      "Touch-Ready Visual Menu & Order Cart",
      "Dine-In, Takeaway & Receipt Printing",
      "Cashier Shift & Sales Analytics",
      "Role-Protected POS Authentication",
    ],
    techStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Vercel"],
  },
  {
    id: 4,
    slug: "carrypos-cash-and-carry",
    title: "CarryPOS — Cash & Carry ERP",
    category: "Restaurant & Retail POS",
    categories: "Restaurant & Retail POS",
    image: "/assets/img/elaf/portal-carrypos.jpg",
    galleryImages: [
      "/assets/img/elaf/portal-carrypos.jpg",
      "/assets/img/elaf/portal-dineflow.jpg",
    ],
    client: "CarryPOS Retail & Wholesale",
    year: "2026",
    timeline: "Production Portal",
    liveUrl: "https://cash-carry-gamma.vercel.app/",
    summary:
      "Cash & Carry ERP and POS built for fast barcode billing, real-time stock management, and digital khata customer ledgers.",
    overview:
      "CarryPOS powers retail marts, superstores, and cash-and-carry wholesalers with rapid barcode checkout, automated stock deduction, digital khata tracking, and financial reporting.",
    challenge:
      "Cash-and-carry businesses often track fast-moving inventory, credit customers (khata), and counter sales in separate notebooks or disconnected apps.",
    solution:
      "We built an all-in-one Cash & Carry ERP featuring instant product/barcode search billing, live stock alerts, integrated Digital Khata ledgers, and thermal receipt printing.",
    result:
      "Unified counter billing, warehouse stock accuracy, and credit ledger recovery inside a single high-speed web ERP.",
    deliverables: [
      "Barcode & Quick-Search POS Billing",
      "Real-Time Product & Stock Management",
      "Digital Khata (Customer & Supplier Ledger)",
      "Sales, Margin & Inventory Reports",
    ],
    techStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Vercel"],
  },
  {
    id: 5,
    slug: "alder-key-real-estate",
    title: "Alder & Key — Property Management Portal",
    category: "Real Estate",
    categories: "Real Estate",
    image: "/assets/img/elaf/portal-real-estate.jpg",
    galleryImages: [
      "/assets/img/elaf/portal-real-estate.jpg",
      "/assets/img/elaf/hero-showcase.jpg",
    ],
    client: "Alder & Key Property Management",
    year: "2026",
    timeline: "Production Portal",
    liveUrl: "https://real-estate-ochre-pi.vercel.app/",
    summary:
      "Digital real estate and internal property management portal for searchable listings, portfolio tracking, and client operations.",
    overview:
      "Alder & Key Property Management Portal centralizes property listings, search discovery, unit records, and internal real estate workflows in a modern digital workspace.",
    challenge:
      "Property managers and real estate teams lose deal momentum when listings, client inquiries, and unit statuses live across spreadsheets and chat threads.",
    solution:
      "We delivered a sleek property management portal with fast property search, structured listing cards, portfolio organization, and secure team access.",
    result:
      "Digitized end-to-end property portfolio visibility and faster client inquiry turnaround for real estate operations.",
    deliverables: [
      "Property Portfolio & Listing Portal",
      "Instant Search & Filtering Experience",
      "Internal Team & Unit Management",
      "Responsive Web Showcase & Dashboard",
    ],
    techStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Vercel"],
  },
];

export default project_data;
