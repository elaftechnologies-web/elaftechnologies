export interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  bio: string;
}

export interface TestimonialItem {
  id: number;
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const companyInfo = {
  name: "Elaf Technologies",
  shortName: "Elaf",
  tagline: "Custom Software Engineering & Digital Product Studio",
  email: "elaftechnologies@gmail.com",
  emailHref: "mailto:elaftechnologies@gmail.com",
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/elaf-technologies-289b2a454/",
    github: "https://github.com/elaftechnologies-web",
    instagram: "https://www.instagram.com/elaftechnologies786/",
  },
  phone: "+92 300 123 4567",
  addressLine1: "House No. 12, Block 8, New Civil Line",
  addressLine2: "Behind State Bank of Pakistan",
  fullAddress:
    "House No. 12, Block 8, New Civil Line, Behind State Bank of Pakistan",
  hours: "Mon – Fri · 9:00 AM – 6:00 PM PKT (Flexible Overlap for US/EU/UK)",
};

export const teamMembers: TeamMember[] = [
  {
    id: "muneeb",
    initials: "MG",
    name: "Syed Muneeb Ahsan Gilani",
    role: "Managing Partner / TD",
    bio: "Syed Muneeb Ahsan Gilani is the Managing Partner at Elaf Technologies. He plays a key role in driving business growth, building strong client relationships, and leading strategic initiatives. With a focus on innovation and practical solutions, he works closely with teams and clients to deliver technology services that create lasting value.",
  },
  {
    id: "arfan",
    initials: "MA",
    name: "Muhammad Arfan",
    role: "Managing Director",
    bio: "Muhammad Arfan is the Managing Director of Elaf Technologies. He leads the company with a focus on business growth, innovation, and delivering reliable technology solutions. He is committed to building strong client relationships and helping businesses achieve their goals through practical digital solutions.",
  },
  {
    id: "danish",
    initials: "MD",
    name: "Muhammad Danish",
    role: "Project Manager & Python/AI Engineer",
    bio: "Muhammad Danish is a Project Manager and Python/AI Engineer at Elaf Technologies. He leads development projects while building AI-powered applications and Python solutions that help businesses automate tasks and improve efficiency.",
  },
  {
    id: "areeba",
    initials: "AJ",
    name: "Areeba Jabbar",
    role: "Web Developer",
    bio: "Areeba Jabbar is a Web Developer at Elaf Technologies. She develops web applications and AI-driven solutions that help businesses automate processes and improve productivity.",
  },
  {
    id: "khizar",
    initials: "KA",
    name: "Khizar Awan",
    role: "Web Developer",
    bio: "Khizar Awan is a Web & Shopify Developer at Elaf Technologies. He builds and customizes Shopify stores and web applications, creating fast, user-friendly, and reliable eCommerce solutions for businesses.",
  },
  {
    id: "muskan",
    initials: "MK",
    name: "Muskan",
    role: "Office Manager",
    bio: "Muskan is the Office Manager & Social Media Marketer at Elaf Technologies. She oversees daily studio operations, manages social media accounts, creates engaging content, and helps grow brand awareness through consistent online marketing.",
  },
];

export const testimonialsData: TestimonialItem[] = [
  {
    id: 1,
    quote:
      "Elaf Technologies rebuilt our treasury reconciliation engine in 14 weeks without disrupting live operations. Their engineers asked the right edge-case questions from week one and shipped clean, well-documented code.",
    name: "Daniel Lindqvist",
    role: "VP of Finance Operations",
    company: "Nordic Freight & Trade Co.",
    avatar: "/assets/img/elaf/client-1.svg",
  },
  {
    id: 2,
    quote:
      "Before RoutePulse, our dispatchers spent hours chasing driver updates over phone calls. Elaf delivered a rock-solid dispatch portal that keeps every route synchronized in real time.",
    name: "Nadia Mansoor",
    role: "Director of Logistics",
    company: "MetroLine Parcel Logistics",
    avatar: "/assets/img/elaf/client-2.svg",
  },
  {
    id: 3,
    quote:
      "What stood out with Elaf Technologies was their product discipline. They shadowed our clinic receptionists before writing a line of code, and the resulting portal cut scheduling calls by more than 40%.",
    name: "Dr. Raza Saeed",
    role: "Managing Partner",
    company: "CareBridge Clinics",
    avatar: "/assets/img/elaf/client-3.svg",
  },
];

export const faqsData: FaqItem[] = [
  {
    id: "faqQuestion1",
    question: "What types of software does Elaf Technologies build?",
    answer:
      "We design and engineer custom web platforms, SaaS applications, B2B portals, and internal ERP or workflow automation tools tailored to your business operations.",
  },
  {
    id: "faqQuestion2",
    question: "How long does a typical project take from kickoff to launch?",
    answer:
      "Most focused MVPs and customer portals ship in 8 to 12 weeks. Larger multi-module enterprise platforms typically run 14 to 20 weeks, with working staging builds delivered for review every Friday.",
  },
  {
    id: "faqQuestion3",
    question: "Do we own 100% of the source code and intellectual property?",
    answer:
      "Yes. All repositories, design files, cloud infrastructure configurations, and intellectual property belong exclusively to your company from day one.",
  },
  {
    id: "faqQuestion4",
    question: "Can you work alongside our internal engineering or product team?",
    answer:
      "Yes. We frequently embed directly into client Slack channels, GitHub organizations, and sprint boards—either owning an entire product stream end-to-end or augmenting your team with senior frontend, backend, or cloud engineers.",
  },
  {
    id: "faqQuestion5",
    question: "What happens after our software launches?",
    answer:
      "Every launch includes a stabilization warranty window, observability setup, and handover documentation. Many clients also stay on a lightweight monthly retainer for feature iterations, security updates, and cloud scaling.",
  },
];
