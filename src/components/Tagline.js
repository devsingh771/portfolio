import React from "react";
import { Fade } from "react-awesome-reveal";
import data from "../data/content.json";

export default function Tagline() {
  const { profile } = data;

  return (
    <div className="container-fluid taglinediv text-center">
      <div className="background-overlay"></div>

      <Fade direction="down" triggerOnce={true}>
        <h1>Hi 👋, I'm {profile.name}</h1>
      </Fade>
      <Fade cascade>
        <h4 className="fw-semibold hero-tagline mt-2">
          {profile.tagline}
        </h4>
        <div className="hero-meta mt-3">
          <span className="hero-pill">
            <i className="fa-solid fa-location-dot me-2 text-danger"></i>
            {profile.location}
          </span>
          <span className="hero-pill ms-2">
            <i className="fa-solid fa-phone me-2 text-success"></i>
            {profile.phone}
          </span>
        </div>
      </Fade>

      <Fade direction="up" triggerOnce={true}>
        <div className="my-4 hero-actions">
          <a href={`mailto:${profile.email}`}>
            <button type="button" className="btn btn1">
              <i className="fa-solid fa-envelope me-2"></i>
              Email Me
            </button>
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <button type="button" className="btn btn2">
              <i className="fa-brands fa-linkedin me-2"></i>
              LinkedIn
            </button>
          </a>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <button type="button" className="btn btn1">
              <i className="fa-brands fa-github me-2"></i>
              GitHub
            </button>
          </a>
        </div>
      </Fade>
    </div>
  );
}
