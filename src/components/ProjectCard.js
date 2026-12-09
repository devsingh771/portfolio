import React from "react";
import fallbackImg from "../assets/project-img-2.jpg";

export default function ProjectCard(props) {
  // Split hashtags into individual tech badges if present
  const tags = props.tech
    ? props.tech.split(" ").filter((t) => t.trim().length > 0)
    : [];

  const liveLink = props.live_url || props.liveUrl || props.live_demo || props.demo_url;

  return (
    <div className="card projectcard">
      <div className="row align-items-center">
        <div className="col-lg-7 py-3">
          <div className="d-flex align-items-center flex-wrap gap-2 mb-2">
            <h2 className="fw-bold project-title mb-0">{props.title}</h2>
            {liveLink && (
              <span className="project-live-tag">
                <span className="pulse-dot"></span> Live Deployed
              </span>
            )}
          </div>
          <p className="project-description mt-2">{props.content}</p>
          <div className="project-tags-container mt-3 mb-3">
            {tags.map((tag, idx) => (
              <span key={idx} className="project-badge">
                {tag}
              </span>
            ))}
          </div>
          <div className="project-actions">
            {liveLink && (
              <a
                href={liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-live"
              >
                <i className="fa-solid fa-arrow-up-right-from-square me-2"></i>
                Live Demo
              </a>
            )}
            {props.url && (
              <a
                href={props.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-code"
              >
                <i className="fa-brands fa-github me-2"></i>
                View Code
              </a>
            )}
          </div>
        </div>

        <div className="col-lg-5 text-center">
          <img
            src={props.img || fallbackImg}
            alt={props.title}
            className="img-fluid project-img shadow"
          />
        </div>
      </div>
    </div>
  );
}
