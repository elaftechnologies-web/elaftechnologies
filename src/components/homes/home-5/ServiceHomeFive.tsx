const capabilities = [
  {
    icon: "flaticon-coding",
    title: "Custom Web Platforms",
    desc: "Type-safe SaaS dashboards, B2B portals, and internal operational tools engineered in React and Next.js.",
    delay: "0.5",
  },
  {
    icon: "flaticon-new-features",
    title: "Enterprise & Automation",
    desc: "Custom ERP workflows, automated reporting, and business process tools built to eliminate manual work.",
    delay: "0.6",
  },
  {
    icon: "flaticon-update",
    title: "Cloud & API Systems",
    desc: "Scalable Node.js and Python services, PostgreSQL data models, third-party integrations, and automated CI/CD.",
    delay: "0.7",
  },
  {
    icon: "flaticon-support-1",
    title: "Product UI/UX Design",
    desc: "Workflow-driven wireframes, interactive prototypes, and reusable component systems built for real users.",
    delay: "0.8",
  },
];

export default function ServiceHomeFive() {
  return (
    <section className="service-section style-three">
      {/* Divider */}
      <div className="divider"></div>
      <div className="container">
        <div className="row g-4">
          {capabilities.map((item, idx) => (
            <div key={idx} className="col-12 col-sm-6 col-xl-3 translateY10">
              <div className="service-card fadeInUp" data-delay={item.delay}>
                <div className="service-icon">
                  <i className={item.icon}></i>
                </div>
                <h4 className="mb-4">{item.title}</h4>
                <p className="mb-0">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
