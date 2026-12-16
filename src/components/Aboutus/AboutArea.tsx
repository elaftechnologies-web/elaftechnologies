import Link from "next/link";
import Image from "next/image";

export default function AboutArea() {
  return (
    <section className="about-section">
      {/* Divider */}
      <div className="divider"></div>

      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-12 col-md-6">
            <div className="about-img pe-xxl-5 translateY10">
              <Image
                className="tilt-image w-auto h-auto"
                src="/assets/img/elaf/about-studio.svg"
                alt="Elaf Technologies engineering studio overview"
                width={640}
                height={640}
                priority
              />
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div className="section-heading">
              <span className="subtitle">About Elaf Technologies</span>
              <h2 className="mb-4 color-change">
                A Focused Software Studio Built Around Long-Term Craft
              </h2>
              <p className="mb-4">
                Elaf Technologies is an independent software agency specializing
                in production web applications, SaaS platforms, and reliable
                backend systems. We work directly with founders and product
                leaders to turn operational bottlenecks into fast, maintainable
                software.
              </p>

              {/* About List */}
              <ul className="list-unstyled about-list mb-5">
                <li>
                  <svg width="28" height="28">
                    <use href="#checkIcon"></use>
                  </svg>
                  Senior product engineers embedded directly in your workflow
                </li>
                <li>
                  <svg width="28" height="28">
                    <use href="#checkIcon"></use>
                  </svg>
                  Weekly staging deployments with transparent sprint scope
                </li>
                <li>
                  <svg width="28" height="28">
                    <use href="#checkIcon"></use>
                  </svg>
                  Clean, documented codebases with 100% client IP ownership
                </li>
              </ul>

              {/* Button */}
              <Link href="/software-hub" className="btn btn-primary">
                <span>
                  Explore Software Hub <i className="ti ti-arrow-up-right"></i>
                </span>
                <span>
                  Explore Software Hub <i className="ti ti-arrow-up-right"></i>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="divider"></div>
    </section>
  );
}
