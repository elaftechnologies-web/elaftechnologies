export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  category:
    | "Backend & Architecture"
    | "Mobile Engineering"
    | "AI & Automation"
    | "Web Engineering"
    | "eCommerce & Product";
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  galleryImages: [string, string];
  excerpt: string;
  tags: string[];
  quote: string;
  sections: BlogSection[];
}

const blog_data: BlogPost[] = [
  {
    id: 1,
    slug: "architecting-idempotent-financial-ledgers-postgresql",
    title: "Architecting Idempotent Financial Ledgers in PostgreSQL & Node.js",
    category: "Backend & Architecture",
    date: "18 Nov, 2025",
    readTime: "7 min read",
    author: "Syed Muneeb Ahsan Gilani",
    authorRole: "Managing Partner / Technical Director",
    image: "/assets/img/elaf/blog/blog-postgresql-ledgers.jpg",
    galleryImages: [
      "/assets/img/elaf/project-finledger.svg",
      "/assets/img/elaf/what-we-do.svg",
    ],
    excerpt:
      "How our engineering team designs double-entry ledger schemas, idempotency keys, and webhook reconciliation workers that eliminate duplicate payouts under high concurrency.",
    tags: ["PostgreSQL", "FinTech", "Node.js", "Architecture"],
    quote:
      "In financial software, reliability is not a feature you bolt on after launch—it starts with an append-only ledger and deterministic state transitions.",
    sections: [
      {
        heading: "Why Mutable Balance Columns Break at Scale",
        paragraphs: [
          "Early-stage SaaS products often model account balances as a single numeric column updated in place. Under low traffic this feels simple, but the moment concurrent webhooks, retries, or partial failures enter production, race conditions and silent balance drift become inevitable.",
          "At Elaf Technologies, every treasury and payout platform we ship starts with an immutable double-entry journal. Rather than overwriting balances, every credit and debit is recorded as a signed ledger line tied to a unique transaction reference.",
        ],
        bullets: [
          "Enforce idempotency keys at the database constraint level rather than only in application memory.",
          "Separate pending holds from settled postings so available funds are always auditable.",
          "Store monetary amounts in integer minor units alongside explicit ISO currency codes.",
        ],
      },
      {
        heading: "Designing Deterministic Webhook Reconciliation",
        paragraphs: [
          "Banking APIs and payment gateways routinely deliver duplicate or out-of-order webhooks. Our Node.js and TypeScript workers validate payload signatures first, persist the raw event into an inbox table, and process state transitions inside serializable database transactions.",
          "When building FinLedger Cloud, shifting from batch CSV reconciliation to an event-driven ledger cut weekly finance close time from 11 hours to under 25 minutes with zero reconciliation discrepancies.",
        ],
      },
      {
        heading: "Operational Observability Before Go-Live",
        paragraphs: [
          "Every ledger rollout pairs automated invariant checks with structured audit logs. Scheduled verification jobs continuously assert that debits equal credits per currency across every settlement window, alerting engineering teams before a customer ever notices an anomaly.",
        ],
      },
    ],
  },
  {
    id: 2,
    slug: "offline-first-mobile-apps-react-native-sqlite",
    title: "Designing Offline-First Mobile Apps with React Native & SQLite",
    category: "Mobile Engineering",
    date: "04 Nov, 2025",
    readTime: "6 min read",
    author: "Muhammad Danish",
    authorRole: "Project Manager & Python/AI Engineer",
    image: "/assets/img/elaf/blog/blog-offline-mobile.svg",
    galleryImages: [
      "/assets/img/elaf/project-routepulse.svg",
      "/assets/img/elaf/story-2.svg",
    ],
    excerpt:
      "Field teams rarely operate on reliable 5G. Here is the local queueing, conflict-resolution, and background sync architecture we use for logistics and inspection apps.",
    tags: ["React Native", "Offline-First", "Mobile Apps", "Logistics"],
    quote:
      "Your field app's toughest environment is not a benchmark test—it is a concrete basement loading dock with zero bars and a driver holding a parcel.",
    sections: [
      {
        heading: "Treating the Device Database as the Primary Source of Truth",
        paragraphs: [
          "When mobile apps treat network requests as synchronous prerequisites for UI updates, field workers lose manifests and timestamps whenever connectivity drops. Instead, we write every barcode scan, photo proof, and signature directly into an embedded SQLite queue first.",
          "The interface responds immediately from local state while an independent sync engine monitors network reachability and drains pending mutations in deterministic order.",
        ],
        bullets: [
          "Attach client-generated UUIDs and monotonic timestamps to every offline mutation.",
          "Compress proof-of-delivery images locally before queuing background uploads.",
          "Surface clear sync badges so operators always know what is saved locally versus confirmed on the server.",
        ],
      },
      {
        heading: "Handling Conflicts Predictably on the Backend",
        paragraphs: [
          "True offline-first architecture requires server endpoints built for delayed delivery. Using NestJS and PostgreSQL, we version mutable entities and separate append-only field events from dispatcher overrides so late-arriving driver updates never clobber dispatch schedules.",
          "For RoutePulse Fleet Dispatch, this pattern raised on-time drop-off compliance to 96.4% and eliminated lost delivery confirmations across more than 400 daily stops.",
        ],
      },
    ],
  },
  {
    id: 3,
    slug: "practical-ai-workflow-automation-python-operations",
    title: "Practical AI Workflow Automation with Python for Operations Teams",
    category: "AI & Automation",
    date: "22 Oct, 2025",
    readTime: "8 min read",
    author: "Muhammad Danish",
    authorRole: "Project Manager & Python/AI Engineer",
    image: "/assets/img/elaf/blog/blog-ai-automation.jpg",
    galleryImages: [
      "/assets/img/elaf/hero-showcase.jpg",
      "/assets/img/elaf/about-studio.svg",
    ],
    excerpt:
      "Moving past generic chatbots: how structured Python pipelines, document extraction, and human-in-the-loop approvals deliver measurable ROI in back-office workflows.",
    tags: ["Python", "AI Automation", "Operations", "SaaS"],
    quote:
      "The highest-ROI AI systems do not replace human judgment—they remove the repetitive triage and data entry standing in front of it.",
    sections: [
      {
        heading: "Identifying Workflows Where AI Actually Pays Off",
        paragraphs: [
          "Many companies start AI initiatives by adding a conversational widget that customers rarely use. In contrast, internal operations teams spend hours every week copying data between PDFs, supplier emails, and ERP forms.",
          "We target high-volume, semi-structured bottlenecks—such as invoice classification, support ticket routing, and compliance checklist verification—where Python services can extract structured JSON with strict schema validation.",
        ],
        bullets: [
          "Pair LLM extraction with deterministic Pydantic schemas and confidence thresholds.",
          "Route low-confidence records to a clean human review queue instead of auto-committing errors.",
          "Log prompt versions, model latency, and token costs alongside standard application metrics.",
        ],
      },
      {
        heading: "Building Guardrails Around Production Pipelines",
        paragraphs: [
          "Production AI automation relies on boring software engineering: idempotent background queues, fallback parsers, rate-limit backoff, and clear audit trails showing why a decision was made.",
          "By keeping AI components modular behind typed Python APIs, teams can upgrade underlying models or swap OCR stages without rewriting core business workflows.",
        ],
      },
    ],
  },
  {
    id: 4,
    slug: "scaling-multi-tenant-b2b-saas-nextjs-typescript",
    title: "Scaling Multi-Tenant B2B SaaS Portals with Next.js & TypeScript",
    category: "Web Engineering",
    date: "09 Oct, 2025",
    readTime: "6 min read",
    author: "Areeba Jabbar",
    authorRole: "Web Developer",
    image: "/assets/img/elaf/blog/blog-nextjs-saas.svg",
    galleryImages: [
      "/assets/img/elaf/project-buildtrack.svg",
      "/assets/img/elaf/story-3.svg",
    ],
    excerpt:
      "Architectural patterns for tenant isolation, role-based access control, and fast server-rendered dashboards in modern Next.js B2B web applications.",
    tags: ["Next.js", "TypeScript", "SaaS", "Web Apps"],
    quote:
      "Multi-tenancy is easiest to get right on day one: make tenant context explicit at every boundary between the UI, API, and database.",
    sections: [
      {
        heading: "Tenant Isolation Without Developer Friction",
        paragraphs: [
          "B2B platforms live or die by data isolation. Whether a workspace serves clinics, logistics brokers, or wholesale buyers, a single missing filter clause can leak sensitive records across organizations.",
          "We combine typed session context in Next.js server boundaries with PostgreSQL row-level security policies and scoped repository helpers so tenant boundaries are enforced both in TypeScript and at the database layer.",
        ],
        bullets: [
          "Centralize RBAC permission checks in shared policy modules reused across routes and UI controls.",
          "Cache per-tenant configuration cleanly using tenant-prefixed cache keys.",
          "Design URL structures and breadcrumbs so multi-location teams can switch workspaces without losing context.",
        ],
      },
      {
        heading: "Keeping Complex Dashboards Snappy",
        paragraphs: [
          "Enterprise users spend hours inside operational tables, approval queues, and reporting filters. Using React Server Components for initial data hydration alongside lightweight client filtering ensures interfaces feel instant even over large datasets.",
        ],
      },
    ],
  },
  {
    id: 5,
    slug: "custom-b2b-storefronts-beyond-off-the-shelf-plugins",
    title: "Building High-Converting Custom Storefronts Beyond Off-the-Shelf Plugins",
    category: "eCommerce & Product",
    date: "25 Sep, 2025",
    readTime: "5 min read",
    author: "Khizar Awan",
    authorRole: "Web & Shopify Developer",
    image: "/assets/img/elaf/blog/blog-custom-storefronts.jpg",
    galleryImages: [
      "/assets/img/elaf/project-cartcraft.svg",
      "/assets/img/elaf/story-1.svg",
    ],
    excerpt:
      "When growing wholesale and D2C brands outgrow bloated theme plugins, custom Shopify architectures and bespoke B2B portals unlock speed and higher reorder rates.",
    tags: ["Shopify", "eCommerce", "B2B", "Performance"],
    quote:
      "Every unnecessary third-party script slows down checkout and fragments your customer data. Purpose-built storefront logic pays back in conversion and maintainability.",
    sections: [
      {
        heading: "Where Standard Storefront Plugins Hit a Wall",
        paragraphs: [
          "Off-the-shelf templates and stacked storefront apps help businesses launch quickly, but they introduce conflicting JavaScript bundles, sluggish page transitions, and rigid checkout flows once contract pricing or multi-warehouse inventory enters the picture.",
          "For B2B and high-volume retail teams, buyers expect negotiated tier pricing, instant SKU search, and fast bulk reorders rather than consumer-style product carousels.",
        ],
        bullets: [
          "Replace heavy client-side plugin chains with lightweight custom storefront components.",
          "Sync ERP stock levels and account-specific price lists on predictable background intervals.",
          "Support CSV bulk ordering and one-click repeat purchase orders for recurring trade accounts.",
        ],
      },
      {
        heading: "Measurable Impact on Reorder Velocity",
        paragraphs: [
          "When we engineered CartCraft B2B Wholesale, shifting manual phone and email orders into a streamlined self-service portal moved 64% of wholesale volume online and raised average reorder frequency by 28%.",
        ],
      },
    ],
  },
];

export default blog_data;

