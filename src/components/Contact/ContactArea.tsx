"use client";

import { FormEvent, useState } from "react";
import { companyInfo } from "@/data/company-data";

export default function ContactArea() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <>
      <section className="contact-info-section">
        {/* Divider */}
        <div className="divider"></div>

        <div className="container">
          <div className="row g-5">
            {/* Contact Info Card */}
            <div className="col-12 col-md-6 col-lg-5">
              <div className="contact-info-card me-xxl-5">
                <h2 className="mb-5">{companyInfo.phone}</h2>

                <div className="contact-sm-card">
                  <h4 className="mb-3">Studio Location</h4>
                  <p>{companyInfo.addressLine1}</p>
                  <p>{companyInfo.addressLine2}</p>
                </div>

                <hr />

                <div className="contact-sm-card">
                  <h4 className="mb-3">Mail / Website</h4>
                  <p>
                    <a
                      href={companyInfo.emailHref}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {companyInfo.email}
                    </a>
                  </p>
                </div>

                <hr />

                <div className="contact-sm-card">
                  <h4 className="mb-3">Working Hours</h4>
                  <p className="mb-4">{companyInfo.hours}</p>
                  {/* Social Navigation */}
                  <div className="social-nav">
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
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="col-12 col-md-6 col-lg-7">
              <div className="section-heading">
                <span className="subtitle">Start a Project</span>
                <h2 className="mb-4">
                  Tell Elaf Technologies About What You&apos;re Building.
                </h2>
                <p className="mb-5">
                  Share your goals, rough timeline, or technical requirements. Our
                  engineering lead will respond within one business day.
                </p>
              </div>

              {submitted && (
                <div
                  className="alert mb-4 p-4 rounded-3"
                  style={{
                    backgroundColor: "rgba(2, 108, 182, 0.10)",
                    border: "1px solid rgba(2, 108, 182, 0.30)",
                    color: "#071A40",
                  }}
                  role="alert"
                >
                  <strong>Inquiry received.</strong> Thank you for reaching out to
                  Elaf Technologies — our team will review your project brief and
                  get back to you shortly.
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row g-4">
                  <div className="col-12 col-md-6">
                    <div className="form-group">
                      <input
                        type="text"
                        className="form-control bg-secondary"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="form-group">
                      <input
                        type="email"
                        className="form-control bg-secondary"
                        placeholder="Work email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-group">
                      <input
                        type="text"
                        className="form-control bg-secondary"
                        placeholder="Project type (e.g. Web Platform, SaaS, ERP)"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-group">
                      <textarea
                        className="form-control bg-secondary"
                        placeholder="Describe your scope, timeline, and goals..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                      ></textarea>
                    </div>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-primary w-100 rounded-3">
                      <span>
                        Send Project Inquiry <i className="ti ti-arrow-up-right"></i>
                      </span>
                      <span>
                        Send Project Inquiry <i className="ti ti-arrow-up-right"></i>
                      </span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider"></div>
      </section>

      {/* Maps Section */}
      <div className="maps-section">
        <iframe
          title="Elaf Technologies Location"
          src="https://maps.google.com/maps?q=House%20No%2012%20Block%208%20New%20Civil%20Line%20Behind%20State%20Bank%20of%20Pakistan&t=&z=15&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
        ></iframe>
      </div>
    </>
  );
}
