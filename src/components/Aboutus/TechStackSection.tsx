const stackItems = [
  {
    icon: "ti ti-brand-nextjs",
    name: "Next.js & React",
    desc: "Server-rendered web apps, client portals, and responsive interfaces.",
  },
  {
    icon: "ti ti-brand-typescript",
    name: "TypeScript",
    desc: "End-to-end type safety across UI components and backend APIs.",
  },
  {
    icon: "ti ti-cpu",
    name: "Python & Automation",
    desc: "Workflow automation, data pipelines, and AI-assisted backend services.",
  },
  {
    icon: "ti ti-server-2",
    name: "Node.js & Python",
    desc: "REST & GraphQL services, background queues, and data pipelines.",
  },
  {
    icon: "ti ti-database",
    name: "PostgreSQL & Redis",
    desc: "Transactional ledgers, full-text search, and low-latency caching.",
  },
  {
    icon: "ti ti-cloud-computing",
    name: "AWS & Docker",
    desc: "Containerized CI/CD pipelines, monitoring, and zero-downtime releases.",
  },
  {
    icon: "ti ti-brand-figma",
    name: "Figma Systems",
    desc: "Accessible design tokens, wireframes, and interactive prototypes.",
  },
];

export default function TechStackSection() {
  return (
    <section className="integration-section bg-secondary">
      {/* Divider */}
      <div className="divider"></div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-9 col-lg-8 col-xl-7 col-xxl-6">
            <div className="section-heading text-center">
              <span className="subtitle">Technology Stack</span>
              <h2 className="mb-0 color-change">
                Proven Tools Behind Every Elaf Technologies Release
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="divider-sm"></div>

      <div className="container">
        <div className="integration-content">
          {stackItems.map((item, idx) => (
            <div key={idx} className="integration-card translateY10">
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  flexShrink: 0,
                  borderRadius: "12px",
                  backgroundColor: "rgba(7, 26, 64, 0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#071A40",
                  fontSize: "30px",
                }}
              >
                <i className={item.icon}></i>
              </div>
              <div>
                <h5 className="mb-1">{item.name}</h5>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="divider"></div>
    </section>
  );
}

