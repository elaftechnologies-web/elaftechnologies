export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  category:
    | "Healthcare & Labs"
    | "POS & Retail"
    | "Distribution & ERP"
    | "Education"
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
    slug: "smh-hms-clinic-hospital",
    title: "SMH-HMS — Small Hospital Management",
    category: "Healthcare & Labs",
    categories: "Healthcare & Labs",
    image: "/assets/img/elaf/portal-smh-hms.jpg",
    galleryImages: [
      "/assets/img/elaf/portal-smh-hms.jpg",
      "/assets/img/elaf/portal-hms.jpg",
    ],
    client: "Siddique Medical Hospital",
    year: "2026",
    timeline: "Production Portal",
    liveUrl: "https://smh-hms-demo.vercel.app/",
    summary:
      "Focused Hospital Management Software built for small and mid-size hospitals covering reception, ward beds, appointments, and daily analytics.",
    overview:
      "SMH-HMS gives small and growing hospitals an approachable, lightweight digital portal to manage reception check-ins, inpatient beds, doctor appointments, and financial reporting without enterprise complexity.",
    challenge:
      "Smaller hospitals and medical centers need modern patient and bed tracking without heavy hardware requirements or complex multi-month onboarding.",
    solution:
      "We built a streamlined browser-based HMS portal tailored for fast reception workflows, ward occupancy monitoring, appointment scheduling, and daily revenue summaries.",
    result:
      "Enabled quick staff adoption, clearer ward and OPD visibility, and reliable digital records across shifts.",
    deliverables: [
      "Reception & Patient Check-In Portal",
      "Ward & Bed Occupancy Tracking",
      "Doctor Appointment Management",
      "Daily Clinical & Billing Reports",
    ],
    techStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Vercel"],
  },
  {
    id: 3,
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
    id: 4,
    slug: "dineflow-restaurant-pos",
    title: "DineFlow — Restaurant POS & Management",
    category: "POS & Retail",
    categories: "POS & Retail",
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
    id: 5,
    slug: "carrypos-cash-and-carry",
    title: "CarryPOS — Cash & Carry ERP",
    category: "POS & Retail",
    categories: "POS & Retail",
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
    id: 6,
    slug: "hassanpos-computer-shop",
    title: "HassanPOS — Computer Shop Management",
    category: "POS & Retail",
    categories: "POS & Retail",
    image: "/assets/img/elaf/portal-computer-shop.jpg",
    galleryImages: [
      "/assets/img/elaf/portal-computer-shop.jpg",
      "/assets/img/elaf/portal-carrypos.jpg",
    ],
    client: "Hassan Computer & Accessories",
    year: "2026",
    timeline: "Production Portal",
    liveUrl: "https://computer-shop-orcin.vercel.app/dashboard",
    summary:
      "Dedicated Computer Shop POS and inventory dashboard for laptops, hardware components, accessories, invoicing, and sales tracking.",
    overview:
      "HassanPOS streamlines IT hardware and computer retail operations with real-time stock visibility across laptops, peripherals, and components alongside fast customer invoicing and margin analytics.",
    challenge:
      "Computer shops manage high-value serialized items, fast-moving accessories, and warranty-linked invoices where manual spreadsheets easily break down.",
    solution:
      "We engineered an intuitive retail dashboard combining catalog management, quick counter checkout, customer billing history, and daily profit/stock analytics.",
    result:
      "Simplified hardware inventory control, faster walk-in billing, and clear visibility into top-selling tech categories.",
    deliverables: [
      "IT Hardware & Accessory Inventory",
      "Counter POS & Customer Invoicing",
      "Sales & Stock Analytics Dashboard",
      "Supplier & Purchase Tracking",
    ],
    techStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Vercel"],
  },
  {
    id: 7,
    slug: "bunyaadpro-bricks-distributor",
    title: "BunyaadPro ERP — Bricks Distributor Hub",
    category: "Distribution & ERP",
    categories: "Distribution & ERP",
    image: "/assets/img/elaf/portal-bricks-distributor.jpg",
    galleryImages: [
      "/assets/img/elaf/portal-bricks-distributor.jpg",
      "/assets/img/elaf/portal-carrypos.jpg",
    ],
    client: "BunyaadPro Building Materials",
    year: "2026",
    timeline: "Production Portal",
    liveUrl: "https://bricks-distributor-hub.vercel.app/",
    summary:
      "Building Material & Bricks Distribution ERP with Munshi login, truck dispatch tracking, brick grade stock, and digital khata ledgers.",
    overview:
      "BunyaadPro ERP digitizes brick kiln and building-material distribution workflows—tracking orders, truckloads, site deliveries, munshi operations, and contractor khata accounts in one portal.",
    challenge:
      "Bricks and construction supply distributors handle high-volume credit deliveries and site dispatches on paper slips, leading to billing disputes and lost receivables.",
    solution:
      "We built a domain-specific Munshi & Khata ERP suite covering brick grade inventory, delivery challans, fleet dispatch logs, and automated party balance ledgers.",
    result:
      "Eliminated manual register discrepancies and gave distributors instant visibility into daily dispatches and pending contractor balances.",
    deliverables: [
      "Munshi Portal & Role-Based Login",
      "Brick Grade & Yard Stock Tracking",
      "Truck Dispatch & Delivery Challans",
      "Contractor & Supplier Khata Suite",
    ],
    techStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Vercel"],
  },
  {
    id: 8,
    slug: "smc-school-management",
    title: "SMC — School & College Management",
    category: "Education",
    categories: "Education",
    image: "/assets/img/elaf/portal-school-management.jpg",
    galleryImages: [
      "/assets/img/elaf/portal-school-management.jpg",
      "/assets/img/elaf/hero-showcase.jpg",
    ],
    client: "Smart Model College",
    year: "2026",
    timeline: "Production Portal",
    liveUrl: "https://smc-demo-neon.vercel.app/",
    summary:
      "Complete School & College Management portal for student admissions, attendance, fee vouchers, timetables, and academic reporting.",
    overview:
      "SMC brings school administrators, teachers, and finance desks together in a single digital campus portal covering admissions, class attendance, fee collection, and academic performance.",
    challenge:
      "Schools and colleges managing attendance registers, monthly fee challans, and exam records manually face recurring administrative delays and parent communication gaps.",
    solution:
      "We built an all-in-one School Management web portal with centralized student profiles, daily attendance tracking, automated fee ledger management, and campus analytics.",
    result:
      "Reduced administrative paperwork, accelerated fee reconciliation, and gave leadership real-time visibility across classes and enrollments.",
    deliverables: [
      "Student Admissions & Class Directory",
      "Attendance & Academic Scheduling",
      "Fee Vouchers & Dues Management",
      "Principal & Admin Analytics Portal",
    ],
    techStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Vercel"],
  },
  {
    id: 9,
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
  {
    id: 10,
    slug: "hisabkit-pos-software",
    title: "HisabKit — POS & ERP Software",
    category: "POS & Retail",
    categories: "POS & Retail",
    image: "/assets/img/elaf/portal-hisabkit.jpg",
    galleryImages: [
      "/assets/img/elaf/portal-hisabkit.jpg",
      "/assets/img/elaf/portal-carrypos.jpg",
    ],
    client: "HisabKit Retail & ERP",
    year: "2026",
    timeline: "Production Portal",
    liveUrl: "https://rtc-erp.vercel.app/",
    summary:
      "Modern Point of Sale (POS) and ERP software for fast barcode billing, inventory control, thermal receipt printing, and business accounting.",
    overview:
      "HisabKit POS Software simplifies daily retail and wholesale operations with an intuitive counter checkout interface, real-time stock tracking, thermal receipt printing, and live sales analytics.",
    challenge:
      "Retailers and growing businesses struggle with manual registers and disconnected billing tools that slow down checkout and obscure daily profit.",
    solution:
      "We engineered a responsive, high-speed POS and ERP web portal featuring barcode-ready billing, automated inventory updates, customer ledgers, and visual sales reporting.",
    result:
      "Faster counter checkout, accurate real-time stock visibility, and effortless daily business accounting.",
    deliverables: [
      "Barcode & Quick-Search POS Billing",
      "Real-Time Inventory & Stock Control",
      "Thermal Receipt Printing & Invoicing",
      "Sales, Expense & Profit Analytics",
    ],
    techStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Vercel"],
  },
  {
    id: 11,
    slug: "bakeflow-pos-software",
    title: "BakeFlow — Bakery POS & Production",
    category: "POS & Retail",
    categories: "POS & Retail",
    image: "/assets/img/elaf/portal-bakeflow.jpg",
    galleryImages: [
      "/assets/img/elaf/portal-bakeflow.jpg",
      "/assets/img/elaf/portal-carrypos.jpg",
    ],
    client: "BakeFlow Bakery & Confectionery",
    year: "2026",
    timeline: "Production Portal",
    liveUrl: "https://bakery-one-delta.vercel.app/",
    summary:
      "Dedicated Bakery POS and production tracking software for custom cake orders, batch production, counter billing, and thermal receipts.",
    overview:
      "BakeFlow streamlines bakery and confectionery operations by connecting kitchen production batches with fast counter billing and order tracking.",
    challenge:
      "Bakeries juggle custom cake orders, daily fresh batch production, and fast counter checkouts where manual slips cause missed orders.",
    solution:
      "We built a visual Bakery POS with live production status tracking, quick item billing, and thermal receipt printing.",
    result:
      "Smooth kitchen-to-counter coordination, faster checkout, and zero missed custom orders.",
    deliverables: [
      "Visual Bakery Counter POS",
      "Production & Batch Status Tracking",
      "Custom Cake & Order Management",
      "Thermal Receipt Printing",
    ],
    techStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Vercel"],
  },
  {
    id: 12,
    slug: "stepup-pos-software",
    title: "StepUp — Footwear & Shoe Store POS",
    category: "POS & Retail",
    categories: "POS & Retail",
    image: "/assets/img/elaf/portal-stepup.jpg",
    galleryImages: [
      "/assets/img/elaf/portal-stepup.jpg",
      "/assets/img/elaf/portal-carrypos.jpg",
    ],
    client: "StepUp Footwear",
    year: "2026",
    timeline: "Production Portal",
    liveUrl: "https://stepup-roan.vercel.app/",
    summary:
      "Footwear and shoe store POS with size-wise stock management, color variants, barcode billing, and sales analytics.",
    overview:
      "StepUp POS is tailored for shoe retailers to track inventory by size and color variant while delivering fast counter billing.",
    challenge:
      "Shoe stores manage dozens of size and color combinations per article, making manual stock counts and exchanges error-prone.",
    solution:
      "We created a size-matrix POS interface with instant variant lookup, barcode scanning, and real-time stock updates.",
    result:
      "Accurate size-level inventory visibility and faster customer checkouts.",
    deliverables: [
      "Size & Color Variant Inventory",
      "Barcode & Quick Counter Billing",
      "Stock Alerts & Reorder Tracking",
      "Daily Sales & Profit Reports",
    ],
    techStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Vercel"],
  },
  {
    id: 13,
    slug: "rtc-erp-auto-parts-workshop",
    title: "RTC ERP — Auto Parts & Workshop",
    category: "Distribution & ERP",
    categories: "Distribution & ERP",
    image: "/assets/img/elaf/portal-auto-parts.jpg",
    galleryImages: [
      "/assets/img/elaf/portal-auto-parts.jpg",
      "/assets/img/elaf/portal-hisabkit.jpg",
    ],
    client: "RTC Auto Parts & Workshop",
    year: "2026",
    timeline: "Production Portal",
    liveUrl: "https://rtc-erp.vercel.app/",
    summary:
      "Auto parts inventory and workshop job card ERP for tracking spare parts, service bays, mechanic jobs, and customer billing.",
    overview:
      "RTC ERP Auto Parts & Workshop unifies spare parts stock control with workshop job cards, service history, and invoicing.",
    challenge:
      "Auto workshops and parts dealers struggle to link spare parts issued to specific vehicle job cards and customer accounts.",
    solution:
      "We delivered an integrated parts inventory and job card ERP with barcode billing and service status tracking.",
    result:
      "Eliminated parts leakage and streamlined workshop billing from job intake to delivery.",
    deliverables: [
      "Auto Parts Inventory & Barcode Lookup",
      "Workshop Job Cards & Service Tracking",
      "Customer & Fleet Billing",
      "Supplier & Purchase Management",
    ],
    techStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Vercel"],
  },
  {
    id: 14,
    slug: "rtc-erp-super-mart",
    title: "RTC ERP — Super Mart POS",
    category: "POS & Retail",
    categories: "POS & Retail",
    image: "/assets/img/elaf/portal-super-mart.jpg",
    galleryImages: [
      "/assets/img/elaf/portal-super-mart.jpg",
      "/assets/img/elaf/portal-hisabkit.jpg",
    ],
    client: "RTC Super Mart",
    year: "2026",
    timeline: "Production Portal",
    liveUrl: "https://rtc-erp.vercel.app/",
    summary:
      "High-speed Super Mart POS and ERP for barcode checkout, aisle stock management, expiry alerts, and multi-counter billing.",
    overview:
      "RTC ERP Super Mart powers grocery stores and supermarkets with rapid barcode scanning, automated stock deduction, and daily financial summaries.",
    challenge:
      "Supermarkets handle thousands of fast-moving SKUs where slow checkout queues and stockouts directly hurt revenue.",
    solution:
      "We engineered a high-speed browser POS with instant barcode lookup, thermal receipt printing, and live stock alerts.",
    result:
      "Faster checkout lanes and real-time visibility into fast-moving grocery inventory.",
    deliverables: [
      "High-Speed Barcode POS Billing",
      "Grocery SKU & Stock Management",
      "Thermal Receipt & Discount Rules",
      "Daily Counter & Margin Reports",
    ],
    techStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Vercel"],
  },
  {
    id: 15,
    slug: "rtc-erp-mobile-electronics",
    title: "RTC ERP — Mobile & Electronics",
    category: "POS & Retail",
    categories: "POS & Retail",
    image: "/assets/img/elaf/portal-mobile-electronics.jpg",
    galleryImages: [
      "/assets/img/elaf/portal-mobile-electronics.jpg",
      "/assets/img/elaf/portal-hisabkit.jpg",
    ],
    client: "RTC Mobile & Electronics",
    year: "2026",
    timeline: "Production Portal",
    liveUrl: "https://rtc-erp.vercel.app/",
    summary:
      "Mobile and electronics shop ERP with IMEI/serial number tracking, warranty records, accessory billing, and customer ledgers.",
    overview:
      "RTC ERP Mobile & Electronics tracks serialized smartphones, gadgets, and accessories alongside warranty periods and counter sales.",
    challenge:
      "Mobile shops need accurate IMEI/serial number tracking for warranty claims and high-value stock audits.",
    solution:
      "We built a serial-number-aware POS and inventory system with warranty status tracking and instant customer invoicing.",
    result:
      "Zero serial-number discrepancies and effortless warranty verification at the counter.",
    deliverables: [
      "IMEI & Serial Number Tracking",
      "Warranty & Claim Record Management",
      "Accessory & Device POS Billing",
      "Stock & Profit Analytics",
    ],
    techStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Vercel"],
  },
  {
    id: 16,
    slug: "rtc-erp-wholesale-distribution",
    title: "RTC ERP — Wholesale & Distribution",
    category: "Distribution & ERP",
    categories: "Distribution & ERP",
    image: "/assets/img/elaf/portal-wholesale.jpg",
    galleryImages: [
      "/assets/img/elaf/portal-wholesale.jpg",
      "/assets/img/elaf/portal-hisabkit.jpg",
    ],
    client: "RTC Wholesale & Distribution",
    year: "2026",
    timeline: "Production Portal",
    liveUrl: "https://rtc-erp.vercel.app/",
    summary:
      "Wholesale and distribution ERP for carton/piece unit conversions, bulk order dispatch, delivery challans, and party khata ledgers.",
    overview:
      "RTC ERP Wholesale & Distribution manages bulk orders, multi-unit stock (cartons and pieces), and credit recovery for distributors.",
    challenge:
      "Wholesalers deal with mixed carton/piece pricing, credit parties, and dispatch tracking that break down in manual registers.",
    solution:
      "We created a wholesale order and dispatch ERP with automatic unit conversion, delivery challans, and party khata ledgers.",
    result:
      "Accurate bulk inventory control and faster credit ledger reconciliation.",
    deliverables: [
      "Carton & Piece Unit Management",
      "Wholesale Order & Dispatch Tracking",
      "Party Khata & Credit Ledgers",
      "Route & Delivery Challans",
    ],
    techStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Vercel"],
  },
  {
    id: 17,
    slug: "rtc-erp-garments-footwear",
    title: "RTC ERP — Garments & Footwear",
    category: "POS & Retail",
    categories: "POS & Retail",
    image: "/assets/img/elaf/portal-garments-footwear.jpg",
    galleryImages: [
      "/assets/img/elaf/portal-garments-footwear.jpg",
      "/assets/img/elaf/portal-hisabkit.jpg",
    ],
    client: "RTC Garments & Footwear",
    year: "2026",
    timeline: "Production Portal",
    liveUrl: "https://rtc-erp.vercel.app/",
    summary:
      "Apparel, garments, and footwear POS with size/color matrix inventory, barcode tagging, seasonal discounts, and counter billing.",
    overview:
      "RTC ERP Garments & Footwear helps fashion and apparel stores manage size/color variants, barcode tags, and fast counter sales.",
    challenge:
      "Garment retailers manage hundreds of articles across S–XXL sizes and multiple colors, making manual stock tracking slow.",
    solution:
      "We built a visual size-and-color matrix POS with barcode billing, exchange handling, and real-time stock reports.",
    result:
      "Streamlined variant inventory and faster checkout during peak shopping hours.",
    deliverables: [
      "Size & Color Matrix Inventory",
      "Barcode Tagging & Counter POS",
      "Returns & Exchange Handling",
      "Category & Margin Analytics",
    ],
    techStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Vercel"],
  },
  {
    id: 18,
    slug: "clinic-management-system",
    title: "Clinic Management — Patients & Appointments",
    category: "Healthcare & Labs",
    categories: "Healthcare & Labs",
    image: "/assets/img/elaf/portal-clinic-management.jpg",
    galleryImages: [
      "/assets/img/elaf/portal-clinic-management.jpg",
      "/assets/img/elaf/portal-hisabkit.jpg",
    ],
    client: "CarePoint Clinics",
    year: "2026",
    timeline: "Production Portal",
    liveUrl: "https://rtc-erp.vercel.app/",
    summary:
      "Clinic management portal for patient records, appointment scheduling, doctor queues, prescriptions, and reception billing.",
    overview:
      "Clinic Management System digitizes reception desks with patient profiles, time-slot appointments, visit history, and fee receipts.",
    challenge:
      "Clinics relying on paper registers face appointment overlaps, lost patient histories, and slow reception check-ins.",
    solution:
      "We engineered a clean clinic portal with appointment calendars, patient record search, and instant reception billing.",
    result:
      "Organized daily doctor schedules and faster patient check-in and record retrieval.",
    deliverables: [
      "Patient Profiles & Visit History",
      "Appointment & Queue Scheduling",
      "Reception Billing & Receipts",
      "Clinic Operations Dashboard",
    ],
    techStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Vercel"],
  },
  {
    id: 19,
    slug: "rtc-erp-hardware-sanitary",
    title: "RTC ERP — Hardware & Sanitary",
    category: "POS & Retail",
    categories: "POS & Retail",
    image: "/assets/img/elaf/portal-hardware-sanitary.jpg",
    galleryImages: [
      "/assets/img/elaf/portal-hardware-sanitary.jpg",
      "/assets/img/elaf/portal-hisabkit.jpg",
    ],
    client: "RTC Hardware & Sanitary",
    year: "2026",
    timeline: "Production Portal",
    liveUrl: "https://rtc-erp.vercel.app/",
    summary:
      "Hardware, plumbing, and sanitary store ERP for multi-unit inventory (pcs/sets/meters), contractor billing, and stock control.",
    overview:
      "RTC ERP Hardware & Sanitary manages thousands of fittings, pipes, and sanitaryware items with flexible unit billing and contractor ledgers.",
    challenge:
      "Hardware and sanitary stores sell items in mixed units (pieces, sets, feet, meters) alongside contractor credit accounts.",
    solution:
      "We delivered a unit-flexible POS and inventory ERP with quick item search, contractor khata ledgers, and stock alerts.",
    result:
      "Accurate multi-unit stock tracking and faster billing for walk-in and contractor orders.",
    deliverables: [
      "Multi-Unit Hardware & Sanitary Stock",
      "Fast Counter & Contractor Billing",
      "Supplier & Purchase Invoices",
      "Digital Khata & Profit Reports",
    ],
    techStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Vercel"],
  },
];

export default project_data;
