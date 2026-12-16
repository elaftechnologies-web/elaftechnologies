import Link from "next/link";

const serviceRows = [
  {
    title: "01 ─ Product Discovery",
    description:
      "We map business workflows, user journeys, database schemas, and technical milestones before writing production code—so scope and budget stay predictable.",
    href: "/project-details?slug=hms-hospital-management",
    cta: "See case study",
  },
  {
    title: "02 ─ Web & SaaS Engineering",
    description:
      "From multi-tenant customer portals to internal finance and operations dashboards, we ship accessible, fast React and Next.js applications backed by clean APIs.",
    href: "/project-details?slug=carrypos-cash-and-carry",
    cta: "See case study",
  },
  {
    title: "03 ─ Enterprise & Automation",
    description:
      "We build custom B2B portals, dispatch consoles, and workflow automation systems engineered for high-volume daily operations.",
    href: "/project-details?slug=dineflow-restaurant-pos",
    cta: "See case study",
  },
  {
    title: "04 ─ Cloud & QA Delivery",
    description:
      "Automated test suites, containerized deployments, zero-downtime CI/CD pipelines, and production observability so every release holds up under load.",
    href: "/project-details?slug=labsync-laboratory-lis",
    cta: "See case study",
  },
];

export default function OurServiceHomeFive() {
  return (
    <div className="service-section service-section-pin style-four">
      {/* Divider */}
      <div className="divider"></div>

      <div className="container">
        <div className="row align-items-end g-5">
          <div className="col-12 col-sm-7">
            <div className="section-heading">
              <span className="subtitle text-light">Our Capabilities</span>
              <h2 className="mb-0 text-white">
                How Elaf Technologies Ships Reliable Software
              </h2>
            </div>
          </div>

          <div className="col-12 col-sm-5">
            <div className="text-sm-end">
              <Link href="/projects" className="btn btn-light">
                <span>
                  Explore Projects <i className="ti ti-arrow-up-right"></i>
                </span>
                <span>
                  Explore Projects <i className="ti ti-arrow-up-right"></i>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="divider-sm"></div>

      <div className="container">
        {serviceRows.map((row, index) => (
          <div key={index} className="service-card-three">
            <h3 className="text-white mb-0">{row.title}</h3>
            <div className="service-info">
              <p>{row.description}</p>
              <Link href={row.href as any} className="btn btn-link">
                <span>
                  {row.cta} <i className="ti ti-arrow-up-right"></i>
                </span>
                <span>
                  {row.cta} <i className="ti ti-arrow-up-right"></i>
                </span>
              </Link>
            </div>

            <div className="icon">
              {index === 0 && (
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#FBB911" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12h4l3 8l4 -16l3 8h4" />
                </svg>
              )}
              {index === 1 && (
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#FBB911" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="14" rx="2" />
                  <path d="M8 21h8" />
                  <path d="M12 18v3" />
                  <path d="M7 9l3 2l-3 2" />
                  <path d="M13 13h4" />
                </svg>
              )}
              {index === 2 && (
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#FBB911" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="7" y="2" width="10" height="20" rx="2" />
                  <path d="M11 18h2" />
                  <path d="M10 7l4 4l-4 4" />
                </svg>
              )}
              {index === 3 && (
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#FBB911" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3a9 9 0 1 0 9 9" />
                  <path d="M12 7v5l3 3" />
                  <path d="M16 3l5 5" />
                  <path d="M21 3l-5 5" />
                </svg>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="divider"></div>
    </div>
  );
}
