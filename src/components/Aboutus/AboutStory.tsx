import Count from "@/common/count";
import Link from "next/link";
import Image from "next/image";

export default function AboutStory() {
  return (
    <section className="story-section">
      {/* Divider */}
      <div className="divider"></div>

      <div className="container">
        <div className="story-content">
          <div className="row g-4 align-items-end">
            <div className="col-12 col-lg-8 col-xxl-9">
              <div className="section-heading">
                <h2 className="mb-3">Our Story</h2>
                <p className="mb-5">
                  Elaf Technologies was founded with a straightforward goal: build
                  dependable software without agency bloat. Instead of handing
                  client projects off to junior teams after kickoff, our core
                  architects and product designers stay hands-on from discovery
                  to post-launch support.
                </p>
              </div>

              <div className="row g-4 align-items-end">
                <div className="col-12 col-md-6">
                  {/* About List */}
                  <ul className="about-list list-unstyled">
                    <li>
                      <svg width="20" height="20">
                        <use href="#checkIcon3"></use>
                      </svg>
                      Architecture-First Engineering
                    </li>
                    <li>
                      <svg width="20" height="20">
                        <use href="#checkIcon3"></use>
                      </svg>
                      Transparent Weekly Sprints
                    </li>
                    <li>
                      <svg width="20" height="20">
                        <use href="#checkIcon3"></use>
                      </svg>
                      Direct Communication With Builders
                    </li>
                    <li>
                      <svg width="20" height="20">
                        <use href="#checkIcon3"></use>
                      </svg>
                      Long-Term Maintainability
                    </li>
                  </ul>
                  <div className="divider-sm"></div>
                  {/* Button */}
                  <Link href="/contact" className="btn btn-primary">
                    <span>
                      Work With Us <i className="ti ti-arrow-up-right"></i>
                    </span>
                    <span>
                      Work With Us <i className="ti ti-arrow-up-right"></i>
                    </span>
                  </Link>
                </div>
                <div className="col-12 col-md-6">
                  <Image
                    src="/assets/img/elaf/story-1.svg"
                    alt="Product discovery phase"
                    className="w-auto h-auto"
                    width={600}
                    height={440}
                    priority
                  />
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-4 col-xxl-3">
              <div className="d-flex flex-column gap-4">
                <Image
                  src="/assets/img/elaf/story-2.svg"
                  alt="Agile engineering sprints"
                  className="w-auto h-auto"
                  width={600}
                  height={440}
                  priority
                />
                <Image
                  src="/assets/img/elaf/story-3.svg"
                  alt="Cloud deployment and scaling"
                  className="w-auto h-auto"
                  width={600}
                  height={440}
                  priority
                />
              </div>
            </div>
          </div>

          <div className="divider"></div>

          {/* Cool Facts Wrap */}
          <div className="cool-facts-wrap">
            <div className="row g-0">
              <div className="col-12 col-sm-6 col-lg-3">
                <div className="cool-facts">
                  <h2>
                    <span className="counter">
                      <Count number={6} text="+" add_style={true} />{" "}
                    </span>
                  </h2>
                  <p className="mb-0">Years Building Software</p>
                </div>
              </div>
              <div className="col-12 col-sm-6 col-lg-3">
                <div className="cool-facts">
                  <h2>
                    <span className="counter">
                      <Count number={85} text="+" add_style={true} />{" "}
                    </span>
                  </h2>
                  <p className="mb-0">Products Shipped</p>
                </div>
              </div>
              <div className="col-12 col-sm-6 col-lg-3">
                <div className="cool-facts">
                  <h2>
                    <span className="counter">
                      <Count number={25} text="+" add_style={true} />{" "}
                    </span>
                  </h2>
                  <p className="mb-0">Engineers &amp; Designers</p>
                </div>
              </div>
              <div className="col-12 col-sm-6 col-lg-3">
                <div className="cool-facts">
                  <h2>
                    <span className="counter">
                      <Count number={98} text="%" add_style={true} />{" "}
                    </span>
                  </h2>
                  <p className="mb-0">Client Retention</p>
                </div>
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
