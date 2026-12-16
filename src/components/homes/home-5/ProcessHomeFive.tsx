import Image from "next/image";

const steps = [
  {
    img: "/assets/img/core-img/illustration1.png",
    step: "Step 01",
    title: "Discovery & Scope",
    desc: "We audit your workflows, define technical requirements, and lock in clear sprint milestones.",
    delay: "0.5",
  },
  {
    img: "/assets/img/core-img/illustration2.png",
    step: "Step 02",
    title: "Design & Build",
    desc: "Our designers and engineers ship clean UI components, APIs, and weekly staging builds.",
    delay: "0.6",
  },
  {
    img: "/assets/img/core-img/illustration3.png",
    step: "Step 03",
    title: "Launch & Scale",
    desc: "Automated QA, production cloud deployment, monitoring, and ongoing engineering support.",
    delay: "0.7",
  },
];

export default function ProcessHomeFive() {
  return (
    <section className="process-section bg-secondary">
      {/* Divider */}
      <div className="divider"></div>

      <div className="container">
        <div className="row g-5 g-lg-0 justify-content-center">
          {steps.map((item, idx) => (
            <div key={idx} className="col-12 col-sm-6 col-lg-4">
              <div className="process-card fadeInUp" data-delay={item.delay}>
                <Image
                  className="w-auto"
                  src={item.img}
                  alt={item.title}
                  width={280}
                  height={240}
                  priority
                />
                {/* Step Number */}
                <div className="step-number">
                  <span>{item.step}</span>
                </div>
                {/* Process Body */}
                <div className="process-body">
                  <h4>{item.title}</h4>
                  <p className="mb-0">{item.desc}</p>
                </div>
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
