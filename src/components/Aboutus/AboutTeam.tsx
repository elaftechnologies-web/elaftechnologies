import { teamMembers } from "@/data/company-data";

export default function AboutTeam() {
  return (
    <section className="team-section bg-secondary" id="team">
      <div className="divider"></div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-9 col-lg-8 col-xl-7 col-xxl-6">
            <div className="section-heading text-center">
              <span className="subtitle">Our Team</span>
              <h2 className="mb-3">Meet the Team at Elaf Technologies</h2>
              <p className="mb-0">
                Engineers, product leads, and specialists delivering practical
                digital solutions that meet our clients&apos; business needs.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="divider-sm"></div>

      <div className="container">
        <div className="row g-4 justify-content-center">
          {teamMembers.map((member, index) => {
            const badgeBg =
              index % 3 === 0 ? "#071A40" : index % 3 === 1 ? "#026CB6" : "#0E2554";
            return (
              <div
                key={member.id}
                className="col-12 col-sm-6 col-lg-4 col-xl-3"
              >
                <div
                  className="bg-white rounded-4 p-4 h-100 d-flex flex-column"
                  style={{
                    border: "1px solid rgba(7, 26, 64, 0.12)",
                    boxShadow: "0 12px 30px rgba(7, 26, 64, 0.04)",
                  }}
                >
                  <div className="d-flex flex-column align-items-center text-center mb-3">
                    <div
                      className="mb-3"
                      style={{
                        width: "68px",
                        height: "68px",
                        borderRadius: "50%",
                        backgroundColor: badgeBg,
                        color: "#FFFFFF",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: "var(--Font-Primary)",
                        fontWeight: 700,
                        fontSize: "20px",
                        border: "3px solid rgba(251, 185, 17, 0.45)",
                      }}
                    >
                      {member.initials}
                    </div>
                    <h5 className="mb-1" style={{ color: "#071A40" }}>
                      {member.name}
                    </h5>
                    <span
                      style={{
                        color: "#026CB6",
                        fontWeight: 600,
                        fontSize: "13px",
                      }}
                    >
                      {member.role}
                    </span>
                  </div>

                  <p
                    className="mb-0 text-center"
                    style={{
                      fontSize: "14px",
                      lineHeight: 1.65,
                      color: "var(--Text)",
                    }}
                  >
                    {member.bio}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="divider"></div>
    </section>
  );
}
