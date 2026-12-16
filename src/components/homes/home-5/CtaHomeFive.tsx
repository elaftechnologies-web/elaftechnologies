import Link from "next/link";

export default function CtaHomeFive() {
  return (
    <section
      className="cta-section bg-img bg-dark"
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 50%, rgba(2, 108, 182, 0.28) 0%, rgba(5, 15, 38, 0.96) 65%)",
      }}
    >
      {/* Divider */}
      <div className="divider"></div>

      {/* CTA Content */}
      <div className="cta-content">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-sm-10 col-lg-8">
              <div className="text-center">
                <h2 className="mb-4 text-white heading-chars" data-delay="0.5">
                  Have a Software Project in Mind?
                </h2>
                <p className="mb-5 text-white fadeInUp" data-delay="0.6">
                  Partner with Elaf Technologies to scope, design, and ship your
                  next web platform, SaaS product, or custom internal system.
                </p>
                <Link
                  href="/contact"
                  className="btn btn-light fadeInUp"
                  data-delay="0.7"
                >
                  <span>
                    Start a Conversation <i className="ti ti-arrow-up-right"></i>
                  </span>
                  <span>
                    Start a Conversation <i className="ti ti-arrow-up-right"></i>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="divider"></div>
    </section>
  );
}
