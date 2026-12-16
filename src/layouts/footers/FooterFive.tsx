import Link from "next/link";
import Image from "next/image";
import { companyInfo } from "@/data/company-data";

export default function FooterFive() {
  return (
    <footer className="footer-section style-five">
      {/* Divider */}
      <div className="divider"></div>

      <div className="container">
        <div className="row g-5 g-md-4 g-xl-5">
          {/* Footer Card */}
          <div className="col-12 col-sm-6 col-md-4 col-xl-5">
            <div className="footer-card me-lg-5">
              {/* Footer Logo */}
              <Link
                href="/"
                className="footer-logo mb-4 d-inline-flex align-items-center gap-3"
              >
                <Image
                  src="/assets/img/core-img/elaf-logo.jpg"
                  alt="Elaf Technologies"
                  width={56}
                  height={56}
                  priority
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "1.5px solid rgba(7, 26, 64, 0.14)",
                  }}
                />
                <span className="d-flex flex-column" style={{ lineHeight: 1.05 }}>
                  <span
                    style={{
                      fontFamily: "var(--Font-Primary)",
                      fontWeight: 700,
                      fontSize: "22px",
                      letterSpacing: "0.04em",
                      color: "#071A40",
                    }}
                  >
                    ELAF
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--Font-Secondary)",
                      fontWeight: 600,
                      fontSize: "11px",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "#026CB6",
                    }}
                  >
                    Technologies
                  </span>
                </span>
              </Link>
              <p>
                Elaf Technologies is an independent software engineering agency
                building production web platforms, SaaS products, and
                scalable backend systems for ambitious teams.
              </p>
              {/* Footer Contact Info */}
              <ul className="list-unstyled footer-nav-two theme-two">
                <li>
                  <a
                    href={companyInfo.emailHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="ti ti-mail me-2"></i>
                    {companyInfo.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${companyInfo.phone.replace(/\s+/g, "")}`}>
                    <i className="ti ti-phone me-2"></i>
                    {companyInfo.phone}
                  </a>
                </li>
                <li>
                  <Link href="/contact">
                    <i className="ti ti-map-pin me-2"></i>
                    {companyInfo.fullAddress}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Footer Card */}
          <div className="col-12 col-sm-6 col-md">
            <div className="footer-card">
              <h4 className="mb-4">Company</h4>
              <ul className="list-unstyled footer-nav">
                <li>
                  <Link href="/">
                    <i className="ti ti-chevrons-right"></i> Home
                  </Link>
                </li>
                <li>
                  <Link href="/about-us">
                    <i className="ti ti-chevrons-right"></i> About Us
                  </Link>
                </li>
                <li>
                  <Link href="/software-hub">
                    <i className="ti ti-chevrons-right"></i> Software Hub
                  </Link>
                </li>
                <li>
                  <Link href="/blog">
                    <i className="ti ti-chevrons-right"></i> Blog
                  </Link>
                </li>
                <li>
                  <Link href="/contact">
                    <i className="ti ti-chevrons-right"></i> Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Footer Card */}
          <div className="col-12 col-sm-6 col-md">
            <div className="footer-card">
              <h4 className="mb-4">Resources &amp; Legal</h4>
              <ul className="list-unstyled footer-nav">
                <li>
                  <Link href="/blog">
                    <i className="ti ti-chevrons-right"></i> Engineering Blog
                  </Link>
                </li>
                <li>
                  <Link href="/blog-grid">
                    <i className="ti ti-chevrons-right"></i> Article Archive
                  </Link>
                </li>
                <li>
                  <Link href="/software-hub">
                    <i className="ti ti-chevrons-right"></i> Software Hub
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy">
                    <i className="ti ti-chevrons-right"></i> Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/contact">
                    <i className="ti ti-chevrons-right"></i> Book Consultation
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Footer Card */}
          <div className="col-12 col-sm-6 col-md">
            <div className="footer-card">
              <h4 className="mb-4">Connect</h4>
              <p className="mb-4 fz-16">
                Have a product roadmap or software architecture you want to ship?
                Let&apos;s talk.
              </p>
              {/* Social Nav */}
              <div className="social-nav style-three theme-two">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <i className="ti ti-brand-linkedin"></i>
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <i className="ti ti-brand-github"></i>
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X"
                >
                  <i className="ti ti-brand-x"></i>
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <i className="ti ti-brand-instagram"></i>
                </a>
              </div>
              <div className="mt-4">
                <Link
                  href="/contact"
                  className="btn btn-primary text-nowrap"
                  style={{ height: "50px", padding: "12px 26px" }}
                >
                  <span>
                    Book Discovery Call <i className="ti ti-arrow-up-right"></i>
                  </span>
                  <span>
                    Book Discovery Call <i className="ti ti-arrow-up-right"></i>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="divider"></div>

      {/* Copyright */}
      <div className="copyright-section">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-center align-items-center justify-content-md-between gap-3 gap-lg-4">
            <p className="mb-0 copyright">
              Copyright © {new Date().getFullYear()}{" "}
              <Link href="/">Elaf Technologies</Link>. All rights reserved.
            </p>

            {/* Copyright Nav */}
            <ul className="copyright-nav theme-two justify-content-center list-unstyled d-flex flex-wrap gap-3 gap-lg-4">
              <li>
                <Link href="/about-us">Agency Profile</Link>
              </li>
              <li>
                <Link href="/software-hub">Software Hub</Link>
              </li>
              <li>
                <Link href="/blog">Blog</Link>
              </li>
              <li>
                <Link href="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
