"use client";

import Link from "next/link";
import { useJarallax } from "@/hooks/useJarallax";
import "jarallax/dist/jarallax.css";
import Image from "next/image";

export default function HeroHomeFive() {
  const jarallaxRef = useJarallax(0.6);

  return (
    <section
      className="hero-section bg-dark style-three jarallax"
      ref={jarallaxRef}
      style={{
        backgroundImage:
          "radial-gradient(circle at 78% 28%, rgba(2, 108, 182, 0.28) 0%, rgba(7, 26, 64, 0.12) 48%, rgba(5, 15, 38, 0.96) 100%)",
      }}
    >
      <div className="container">
        <div className="row align-items-center g-5">
          {/* Hero Content */}
          <div className="col-12 col-md-6">
            <div className="hero-content pe-xxl-5">
              <h6
                className="subtitle fadeInUp"
                data-delay="0.5"
                style={{
                  color: "#FBB911",
                  border: "1px solid rgba(251, 185, 17, 0.28)",
                }}
              >
                Elaf Technologies · Software Agency
              </h6>
              <h2 className="mb-4 text-white heading-word" data-delay="0.7">
                Software Built to Ship, Scale &amp; Last
              </h2>
              <p className="mb-5 text-white heading-line" data-delay="0.9">
                We partner with founders and operations teams to design and
                engineer custom web platforms, enterprise software, and reliable
                cloud systems.
              </p>
              {/* Buttons */}
              <div className="d-flex flex-wrap align-items-center gap-3 fadeInUp" data-delay="1">
                <Link href="/software-hub" className="btn btn-light">
                  <span>
                    View Our Work <i className="ti ti-arrow-up-right"></i>
                  </span>
                  <span>
                    View Our Work <i className="ti ti-arrow-up-right"></i>
                  </span>
                </Link>
                <Link href="/contact" className="btn btn-outline-light">
                  <span>
                    Start a Project <i className="ti ti-arrow-up-right"></i>
                  </span>
                  <span>
                    Start a Project <i className="ti ti-arrow-up-right"></i>
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="col-12 col-md-6">
            <div className="hero-image fadeInUp" data-delay="1">
              <Image
                src="/assets/img/elaf/hero-showcase.jpg"
                alt="Elaf Technologies enterprise web software showcase"
                width={1400}
                height={1050}
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
