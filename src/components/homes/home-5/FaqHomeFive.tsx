import Link from "next/link";
import Image from "next/image";
import { faqsData } from "@/data/company-data";

export default function FaqHomeFive() {
  return (
    <section className="faq-section">
      {/* Divider */}
      <div className="divider"></div>

      <div className="container">
        <div className="row g-5">
          {/* Section Heading */}
          <div className="col-12 col-md-6">
            <div className="section-heading pe-xxl-5">
              <span className="subtitle">Questions &amp; Answers</span>
              <h2 className="mb-4">Common Questions About Working With Us</h2>
              <p className="mb-5">
                Clear scope, weekly staging builds, and complete source-code
                ownership. Here is how Elaf Technologies runs software engagements.
              </p>
              <Link href="/contact" className="btn btn-primary">
                <span>
                  Ask Your Question <i className="ti ti-arrow-up-right"></i>
                </span>
                <span>
                  Ask Your Question <i className="ti ti-arrow-up-right"></i>
                </span>
              </Link>
              {/* Question Mark */}
              <div className="question-mark">
                <Image
                  data-speed="0.8"
                  src="/assets/img/core-img/question-mark.png"
                  alt=""
                  width={320}
                  height={320}
                  priority
                />
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6">
            {/* FAQ Accordion */}
            <div className="faq-accordion">
              <div className="accordion" id="faqAccordion">
                {faqsData.map((faq, idx) => (
                  <div key={faq.id} className="accordion-item">
                    <div className="accordion-header">
                      <button
                        className={`accordion-button ${idx === 0 ? "" : "collapsed"}`}
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#${faq.id}`}
                        aria-expanded={idx === 0 ? "true" : "false"}
                        aria-controls={faq.id}
                      >
                        {faq.question}
                      </button>
                    </div>
                    <div
                      id={faq.id}
                      className={`accordion-collapse collapse ${idx === 0 ? "show" : ""}`}
                      data-bs-parent="#faqAccordion"
                    >
                      <div className="accordion-body">{faq.answer}</div>
                    </div>
                  </div>
                ))}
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
