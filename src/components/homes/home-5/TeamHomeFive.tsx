"use client";

import { useState } from "react";
import Link from "next/link";
import { teamMembers } from "@/data/company-data";

export default function TeamHomeFive() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMember = teamMembers[activeIndex];

  return (
    <div className="team-section">
      {/* Divider */}
      <div className="divider"></div>

      <div className="container">
        <div className="row align-items-end g-5">
          <div className="col-12 col-sm-7">
            <div className="section-heading">
              <span className="subtitle">Our Team</span>
              <h2 className="mb-0">The People Behind Elaf Technologies.</h2>
            </div>
          </div>

          <div className="col-12 col-sm-5">
            <div className="text-sm-end">
              <Link href="/about-us#team" className="btn btn-primary">
                <span>
                  View Full Team <i className="ti ti-arrow-up-right"></i>
                </span>
                <span>
                  View Full Team <i className="ti ti-arrow-up-right"></i>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="divider-sm"></div>

      <div className="container">
        <div className="row g-5 g-lg-4 g-xl-5 align-items-start">
          {/* Selected Member Profile Card (No Photos / No Social Links) */}
          <div className="col-12 col-lg-5">
            <div
              className="p-4 p-xl-5 rounded-4"
              style={{
                backgroundColor: "#071A40",
                color: "#FFFFFF",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                minHeight: "380px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div className="d-flex align-items-center justify-content-between mb-4">
                  <div
                    style={{
                      width: "64px",
                      height: "64px",
                      borderRadius: "16px",
                      backgroundColor: "#026CB6",
                      color: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--Font-Primary)",
                      fontWeight: 700,
                      fontSize: "22px",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {activeMember.initials}
                  </div>
                  <span
                    className="px-3 py-2 rounded-pill"
                    style={{
                      backgroundColor: "rgba(251, 185, 17, 0.16)",
                      color: "#FBB911",
                      fontSize: "13px",
                      fontWeight: 600,
                    }}
                  >
                    {activeMember.role}
                  </span>
                </div>

                <h3 className="text-white mb-3">{activeMember.name}</h3>
                <p
                  className="mb-4"
                  style={{
                    color: "#CBD5E1",
                    fontSize: "16px",
                    lineHeight: 1.7,
                  }}
                >
                  {activeMember.bio}
                </p>
              </div>

              <div className="pt-3 border-top" style={{ borderColor: "rgba(255,255,255,0.14)" }}>
                <Link
                  href="/contact"
                  className="d-inline-flex align-items-center gap-2"
                  style={{ color: "#FBB911", fontWeight: 600 }}
                >
                  Work With Our Team <i className="ti ti-arrow-up-right"></i>
                </Link>
              </div>
            </div>
          </div>

          {/* All 7 Team Members Interactive List */}
          <div className="col-12 col-lg-7">
            <div
              className="nav flex-column team-nav-list"
              id="v-pills-tab"
              role="tablist"
              aria-orientation="vertical"
            >
              {teamMembers.map((member, idx) => (
                <div
                  key={member.id}
                  className={`nav-link ${activeIndex === idx ? "active" : ""}`}
                  role="tab"
                  aria-selected={activeIndex === idx}
                  style={{ cursor: "pointer" }}
                  onClick={() => setActiveIndex(idx)}
                >
                  {/* Team Nav */}
                  <div className="team-nav" style={{ padding: "18px 28px" }}>
                    <h2 className="mb-0" style={{ fontSize: "clamp(18px, 2vw, 24px)" }}>
                      {member.name}
                    </h2>
                    <p className="mb-0" style={{ fontSize: "15px" }}>
                      {member.role}
                    </p>
                    <Link
                      href="/about-us#team"
                      className="btn btn-team"
                      aria-label={`View ${member.name} card`}
                    >
                      <i className="ti ti-arrow-up-right"></i>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="divider"></div>
    </div>
  );
}
