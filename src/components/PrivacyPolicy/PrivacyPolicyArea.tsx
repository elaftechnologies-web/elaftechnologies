import Link from "next/link";
import { companyInfo } from "@/data/company-data";

const policySections = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction & Scope",
    paragraphs: [
      `${companyInfo.name} ("we," "our," or "us") respects your privacy and is committed to protecting the personal and business information you share with us. This Privacy Policy explains how we collect, use, store, and safeguard information when you visit our website, explore our Software Hub or Engineering Blog, or contact us regarding software engineering and consulting services.`,
      "By accessing our website or submitting an inquiry through our contact channels, you acknowledge the practices described in this Privacy Policy.",
    ],
  },
  {
    id: "information-collected",
    number: "02",
    title: "Information We Collect",
    paragraphs: [
      "We collect only the information reasonably necessary to communicate with you, scope potential software engagements, and maintain a reliable, secure website experience.",
    ],
    bullets: [
      "Contact & Inquiry Information: Name, business email address, phone number, company name, and project details you voluntarily provide when booking a discovery call or sending us a message.",
      "Client & Project Materials: Technical requirements, architecture briefs, and business workflow documentation shared during consultations or active development engagements.",
      "Technical & Usage Metadata: Browser type, device screen dimensions, referring URLs, pages visited, and approximate region/IP logs used strictly for security monitoring, diagnostics, and performance optimization.",
    ],
  },
  {
    id: "how-we-use-data",
    number: "03",
    title: "How We Use Your Information",
    paragraphs: [
      "We process personal and organizational information strictly for legitimate business and operational purposes:",
    ],
    bullets: [
      "To respond to discovery requests, technical questions, and software project proposals.",
      "To plan, architect, build, and support custom web, mobile, AI, and cloud software solutions for our clients.",
      "To maintain website stability, prevent abuse or unauthorized access, and troubleshoot technical issues.",
      "To comply with applicable legal, accounting, and contractual obligations.",
    ],
  },
  {
    id: "cookies",
    number: "04",
    title: "Cookies & Essential Technologies",
    paragraphs: [
      "Our website uses minimal, essential browser storage and technical cookies required for smooth navigation, responsive layout rendering, and security protection. We do not use intrusive cross-site advertising trackers or sell browsing behavior to third-party ad networks.",
      "You can control or clear cookies at any time through your browser settings. Disabling certain essential storage mechanisms may affect minor interactive features on the site.",
    ],
  },
  {
    id: "data-sharing",
    number: "05",
    title: "Data Sharing & Trusted Subprocessors",
    paragraphs: [
      "Elaf Technologies never sells, rents, or trades your personal information. We share data only in limited, controlled circumstances:",
    ],
    bullets: [
      "Infrastructure & Communication Providers: Trusted cloud hosting, email delivery, and version-control providers necessary to operate our digital systems under strict confidentiality commitments.",
      "Legal & Compliance Requests: When required by applicable law, court order, or valid regulatory process, or to protect the rights, safety, and security of our clients and team.",
    ],
  },
  {
    id: "client-confidentiality",
    number: "06",
    title: "Client Confidentiality & Intellectual Property",
    paragraphs: [
      "As a custom software engineering agency, we treat all prospective and active client specifications, source code repositories, credentials, and business metrics as strictly confidential.",
      "Access to client environments and repositories is restricted on a least-privilege basis to authorized engineers assigned to your engagement, and all deliverables and intellectual property remain 100% owned by the client in accordance with our master services agreements.",
    ],
  },
  {
    id: "security-retention",
    number: "07",
    title: "Data Security & Retention",
    paragraphs: [
      "We implement industry-standard technical and organizational safeguards—including TLS encryption in transit, role-based access controls, secure credential management, and regular security reviews—to protect information against unauthorized access, alteration, or loss.",
      "We retain inquiry records and project communications only for as long as needed to fulfill the purposes outlined in this policy, support ongoing client relationships, or satisfy legal and tax recordkeeping requirements.",
    ],
  },
  {
    id: "your-rights",
    number: "08",
    title: "Your Privacy Rights",
    paragraphs: [
      "Depending on your jurisdiction, you may have the right to request access to the personal information we hold about you, ask for corrections to inaccurate details, request deletion of your contact records, or withdraw consent for future communications.",
      "To exercise any of these rights, contact our team directly using the contact details on this page and we will respond promptly.",
    ],
  },
  {
    id: "policy-updates",
    number: "09",
    title: "Policy Updates & Contact Information",
    paragraphs: [
      "We may update this Privacy Policy periodically to reflect improvements to our services, infrastructure, or legal requirements. Any revisions will be posted on this page with an updated effective date.",
      `If you have questions about this Privacy Policy or how ${companyInfo.name} handles data protection, please reach out to us at ${companyInfo.fullAddress} or call ${companyInfo.phone}.`,
    ],
  },
];

export default function PrivacyPolicyArea() {
  return (
    <section className="blog-section">
      {/* Divider */}
      <div className="divider"></div>

      <div className="container">
        <div className="row g-5">
          {/* Main Policy Content */}
          <div className="col-12 col-lg-8">
            <div className="pe-lg-3">
              {/* Intro Header Card */}
              <div className="p-4 p-md-5 rounded-4 bg-secondary mb-5">
                <span
                  className="d-inline-block mb-2 text-uppercase fw-semibold"
                  style={{
                    fontSize: "12px",
                    letterSpacing: "0.12em",
                    color: "#026CB6",
                  }}
                >
                  Legal &amp; Data Protection
                </span>
                <h2 className="mb-3">
                  Privacy Policy for {companyInfo.name}
                </h2>
                <p className="mb-3">
                  Your trust matters to us. This policy outlines how we handle
                  inquiry data, project specifications, and website telemetry
                  with transparency and care.
                </p>
                <div className="d-flex flex-wrap gap-4" style={{ fontSize: "14px", color: "#071A40" }}>
                  <span>
                    <i className="ti ti-calendar text-primary me-1"></i>
                    <strong>Effective Date:</strong> January 1, 2026
                  </span>
                  <span>
                    <i className="ti ti-refresh text-primary me-1"></i>
                    <strong>Last Updated:</strong> December 3, 2026
                  </span>
                </div>
              </div>

              {/* Policy Sections */}
              <div className="d-flex flex-column gap-4">
                {policySections.map((section) => (
                  <article
                    key={section.id}
                    id={section.id}
                    className="p-4 p-md-5 rounded-4 border bg-white"
                    style={{ scrollMarginTop: "110px" }}
                  >
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <span
                        className="d-inline-flex align-items-center justify-content-center rounded-3 fw-bold"
                        style={{
                          width: "40px",
                          height: "40px",
                          backgroundColor: "rgba(2, 108, 182, 0.1)",
                          color: "#026CB6",
                          fontSize: "14px",
                          flexShrink: 0,
                        }}
                      >
                        {section.number}
                      </span>
                      <h3 className="mb-0 h4">{section.title}</h3>
                    </div>

                    <div className="d-flex flex-column gap-3">
                      {section.paragraphs.map((paragraph, idx) => (
                        <p key={idx} className="mb-0">
                          {paragraph}
                        </p>
                      ))}

                      {section.bullets && (
                        <ul className="list-unstyled d-flex flex-column gap-2 mb-0 mt-1">
                          {section.bullets.map((bullet, bIdx) => (
                            <li
                              key={bIdx}
                              className="d-flex align-items-start gap-2"
                            >
                              <i className="ti ti-circle-check-filled text-primary mt-1"></i>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Navigation & Privacy Contact */}
          <div className="col-12 col-lg-4">
            <div className="d-flex flex-column gap-4">
              <div className="widget-card">
                <h4 className="h4 widget-title">Quick Navigation</h4>
                <ul className="blog-list style-two">
                  {policySections.map((section) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`}>
                        <span>
                          {section.number}. {section.title}
                        </span>
                        <i className="ti ti-chevron-right"></i>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="widget-card">
                <h4 className="h4 widget-title">Privacy Questions?</h4>
                <p className="mb-4">
                  Need a mutual NDA before sharing architecture specs, or want
                  to request updates to your contact records? Reach our team
                  directly.
                </p>
                <ul className="list-unstyled d-flex flex-column gap-3 mb-4" style={{ fontSize: "15px" }}>
                  <li className="d-flex align-items-start gap-2">
                    <i className="ti ti-phone text-primary mt-1"></i>
                    <span>{companyInfo.phone}</span>
                  </li>
                  <li className="d-flex align-items-start gap-2">
                    <i className="ti ti-map-pin text-primary mt-1"></i>
                    <span>{companyInfo.fullAddress}</span>
                  </li>
                </ul>
                <Link href="/contact" className="btn btn-primary w-100">
                  <span>
                    Contact Legal &amp; Team <i className="ti ti-arrow-up-right"></i>
                  </span>
                  <span>
                    Contact Legal &amp; Team <i className="ti ti-arrow-up-right"></i>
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

