import React from "react";
import aboutImg from "../assets/About Section Image.png";
import data from "../data/content.json";

export default function About() {
  const { profile, education } = data;

  return (
    <div className="container-fluid aboutdiv" id="about">
      <div className="text-center pb-4">
        <h1>🚀 About Me</h1>
      </div>

      <div className="row align-items-center">
        <div className="col-lg-5 aboutdivcol text-center">
          <img
            src={aboutImg}
            alt="Deepanshu Singh"
            className="img-fluid about-img shadow"
          />
        </div>

        <div className="col-lg-7 aboutdivcol">
          <p className="about-lead">
            {profile.about_summary}
          </p>

          <div className="about-highlights mt-4">
            <div className="highlight-item">
              <div className="highlight-icon">🔭</div>
              <div className="highlight-text">
                <strong>Current Focus:</strong> {profile.current_focus}
              </div>
            </div>

            <div className="highlight-item mt-3">
              <div className="highlight-icon">🌱</div>
              <div className="highlight-text">
                <strong>Currently Learning:</strong> {profile.currently_learning}
              </div>
            </div>

            <div className="highlight-item mt-3">
              <div className="highlight-icon">🤝</div>
              <div className="highlight-text">
                <strong>Open to:</strong> {profile.open_to}
              </div>
            </div>

            {education && (
              <div className="highlight-item mt-3">
                <div className="highlight-icon">🎓</div>
                <div className="highlight-text">
                  <strong>Education:</strong> {education.degree} - {education.institution} ({education.score})
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
