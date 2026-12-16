"use client";

import { FormEvent, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ProjectItem } from "@/data/projects-data";

interface BookDemoModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function BookDemoModal({ project, onClose }: BookDemoModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [demoUrl, setDemoUrl] = useState("");

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setDemoUrl("");
    setError("");
  }, [project?.slug]);

  if (!project || !mounted) return null;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/book-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          notes,
          projectTitle: project.title,
          projectSlug: project.slug,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit request. Please try again.");
      } else {
        setDemoUrl(data.demoUrl || project.liveUrl);
      }
    } catch {
      setError("Network error while sending your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return createPortal(
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
      style={{
        backgroundColor: "rgba(5, 15, 38, 0.72)",
        zIndex: 10050,
        backdropFilter: "blur(4px)",
      }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="bookDemoModalTitle"
    >
      <div
        className="bg-white rounded-4 p-4 p-md-5 w-100 position-relative"
        style={{
          maxWidth: "540px",
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow: "0 24px 60px rgba(5, 15, 38, 0.28)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="btn-close position-absolute"
          style={{ top: "20px", right: "20px" }}
        ></button>

        {!demoUrl ? (
          <>
            <span
              className="d-inline-block px-3 py-1 rounded-pill mb-2"
              style={{
                backgroundColor: "rgba(2, 108, 182, 0.10)",
                color: "#026CB6",
                fontSize: "12px",
                fontWeight: 600,
                textTransform: "uppercase",
              }}
            >
              Book a Demo
            </span>
            <h3 id="bookDemoModalTitle" className="mb-2" style={{ color: "#071A40" }}>
              {project.title}
            </h3>
            <p className="mb-4" style={{ fontSize: "14px", color: "var(--Text)" }}>
              Enter your details below to unlock the live demo link and connect
              with the Elaf Technologies team.
            </p>

            {error && (
              <div className="alert alert-danger py-2 px-3 mb-3" style={{ fontSize: "14px" }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-12">
                  <input
                    type="text"
                    className="form-control bg-secondary"
                    placeholder="Full name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <input
                    type="email"
                    className="form-control bg-secondary"
                    placeholder="Email address *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <input
                    type="tel"
                    className="form-control bg-secondary"
                    placeholder="Phone / WhatsApp *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
                <div className="col-12">
                  <input
                    type="text"
                    className="form-control bg-secondary"
                    placeholder="Company / Organization (optional)"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>
                <div className="col-12">
                  <textarea
                    className="form-control bg-secondary"
                    placeholder="Any specific features you want to see? (optional)"
                    style={{ minHeight: "90px" }}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  ></textarea>
                </div>
                <div className="col-12 mt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-primary w-100 rounded-3"
                  >
                    <span>
                      {submitting ? "Sending Request..." : "Submit & Get Demo Link"}{" "}
                      <i className="ti ti-arrow-up-right"></i>
                    </span>
                    <span>
                      {submitting ? "Sending Request..." : "Submit & Get Demo Link"}{" "}
                      <i className="ti ti-arrow-up-right"></i>
                    </span>
                  </button>
                </div>
              </div>
            </form>
          </>
        ) : (
          <div className="text-center py-3">
            <div
              className="mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle"
              style={{
                width: "64px",
                height: "64px",
                backgroundColor: "rgba(60, 179, 113, 0.14)",
                color: "#237A4B",
                fontSize: "30px",
              }}
            >
              <i className="ti ti-check"></i>
            </div>
            <h3 className="mb-2" style={{ color: "#071A40" }}>
              Demo Link Unlocked
            </h3>
            <p className="mb-4" style={{ fontSize: "15px", color: "var(--Text)" }}>
              Thank you! Your details have been sent to{" "}
              <strong>elaftechnologies@gmail.com</strong>. You can access the{" "}
              <strong>{project.title}</strong> demo below:
            </p>
            <div
              className="p-3 rounded-3 mb-4 text-break"
              style={{
                backgroundColor: "#F4F6FA",
                border: "1px solid rgba(7, 26, 64, 0.14)",
                fontSize: "14px",
                color: "#026CB6",
                fontWeight: 600,
              }}
            >
              {demoUrl}
            </div>
            <div className="d-flex flex-wrap gap-2 justify-content-center">
              <a
                href={demoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <span>
                  Open Live Demo <i className="ti ti-external-link"></i>
                </span>
                <span>
                  Open Live Demo <i className="ti ti-external-link"></i>
                </span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="btn btn-outline-dark"
              >
                <span>Close</span>
                <span>Close</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

