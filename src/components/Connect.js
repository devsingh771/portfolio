import React from "react";
import { Fade } from "react-awesome-reveal";
import data from "../data/content.json";

export default function Connect() {
  const { profile } = data;

  return (
    <div className="container-fluid connectdiv" id="contact">
      <div className="text-center py-4">
        <h1>📬 Let's Connect!</h1>
        <p className="text-muted">Open to opportunities in SDET, QA Automation, Software, and Backend/AI Engineering</p>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-3 col-md-6 mb-3">
          <div className="card text-center connect-card h-100">
            <a
              href={`mailto:${profile.email}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-solid fa-envelope-open-text iconf fa-3x"></i>
            </a>
            <h5 className="pt-3 mb-1">Email</h5>
            <p className="text-muted small">{profile.email}</p>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 mb-3">
          <div className="card text-center connect-card h-100">
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-linkedin fa-3x iconf"></i>
            </a>
            <h5 className="pt-3 mb-1">LinkedIn</h5>
            <p className="text-muted small">Deepanshu Singh</p>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 mb-3">
          <div className="card text-center connect-card h-100">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-github fa-3x iconf"></i>
            </a>
            <h5 className="pt-3 mb-1">GitHub</h5>
            <p className="text-muted small">@devsingh771</p>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 mb-3">
          <div className="card text-center connect-card h-100">
            <a
              href={`tel:${profile.phone}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-solid fa-phone-volume fa-3x iconf"></i>
            </a>
            <h5 className="pt-3 mb-1">Phone</h5>
            <p className="text-muted small">{profile.phone}</p>
          </div>
        </div>
      </div>

      <Fade direction="down" delay={100} triggerOnce={true}>
        <div className="text-center pt-4">
          <h6 className="footer-text">
            <i className="fa-solid fa-wand-magic-sparkles me-1 text-warning"></i>
            Designed & Built with <i className="fa-solid fa-heart iconred mx-1"></i> by{" "}
            <span className="fw-bold text-light">{profile.name}</span>
          </h6>
          <p className="text-secondary small mt-1">
            📍 {profile.location}
          </p>
        </div>
      </Fade>
    </div>
  );
}
