import React from "react";
import data from "../data/content.json";

export default function Education() {
  const { education, certifications } = data;

  return (
    <div className="container-fluid educationdiv" id="education">
      <div className="text-center pb-4">
        <h1>🎓 Education & Certifications</h1>
        <p className="text-muted">Academic background and verified professional credentials</p>
      </div>

      <div className="row g-4 justify-content-center">
        {/* Education Card */}
        <div className="col-lg-5 col-md-6">
          <div className="card education-card h-100 p-4">
            <div className="d-flex align-items-center mb-3">
              <div className="edu-icon me-3">
                <i className="fa-solid fa-graduation-cap fa-2x"></i>
              </div>
              <div>
                <h4 className="fw-bold mb-0">{education.degree}</h4>
                <p className="text-muted mb-0">{education.institution}</p>
              </div>
            </div>
            <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top border-secondary">
              <span className="badge bg-dark-subtle text-light px-3 py-2 border border-secondary">
                <i className="fa-regular fa-calendar me-1"></i> {education.duration}
              </span>
              <span className="badge bg-success-subtle text-success-emphasis px-3 py-2 border border-success">
                <i className="fa-solid fa-award me-1"></i> {education.score}
              </span>
            </div>
            <div className="mt-3 text-secondary small">
              <i className="fa-solid fa-location-dot me-1"></i> {education.location}
            </div>
          </div>
        </div>

        {/* Certifications Card */}
        <div className="col-lg-7 col-md-6">
          <div className="card education-card h-100 p-4">
            <h4 className="fw-bold mb-3">
              <i className="fa-solid fa-certificate text-warning me-2"></i>
              Certifications & Highlights
            </h4>
            <div className="row g-3">
              {certifications.map((cert, idx) => (
                <div key={idx} className="col-sm-6">
                  {cert.url ? (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-decoration-none d-block h-100"
                    >
                      <div className="cert-item p-3 rounded h-100 d-flex flex-column justify-content-between">
                        <div>
                          <div className="d-flex align-items-center justify-content-between mb-1">
                            <div className="d-flex align-items-center">
                              <i className={`${cert.icon} me-2 text-warning`}></i>
                              <strong className="cert-name">{cert.name}</strong>
                            </div>
                            <i className="fa-solid fa-arrow-up-right-from-square cert-link-icon ms-2"></i>
                          </div>
                          <span className="text-muted small">{cert.issuer}</span>
                        </div>
                        <div className="mt-2 text-end">
                          <span className="cert-view-badge">
                            View Credential <i className="fa-solid fa-chevron-right ms-1"></i>
                          </span>
                        </div>
                      </div>
                    </a>
                  ) : (
                    <div className="cert-item p-3 rounded h-100">
                      <div className="d-flex align-items-center mb-1">
                        <i className={`${cert.icon} me-2 text-warning`}></i>
                        <strong className="cert-name">{cert.name}</strong>
                      </div>
                      <span className="text-muted small">{cert.issuer}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
