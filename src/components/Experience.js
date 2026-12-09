import React, { useState } from "react";
import data from "../data/content.json";

function renderHighlightedText(text) {
  return text.split(/(\*\*.*?\*\*)/g).map((part, idx) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <span key={idx} className="exp-highlight">
        {part.slice(2, -2)}
      </span>
    ) : (
      part
    )
  );
}

export default function Experience() {
  // Start with first experience open by default
  const [expandedIndices, setExpandedIndices] = useState([0]);

  const toggleExpand = (index) => {
    if (expandedIndices.includes(index)) {
      setExpandedIndices(expandedIndices.filter((i) => i !== index));
    } else {
      setExpandedIndices([...expandedIndices, index]);
    }
  };

  return (
    <div className="container-fluid experiencediv" id="experience">
      <div className="text-center py-4">
        <h1>💼 Professional Experience</h1>
        <p className="text-muted">Test automation, QA engineering, API validation, and backend development</p>
      </div>
      <div className="experience-list">
        {data.experience.map((exp, index) => {
          const isExpanded = expandedIndices.includes(index);
          return (
            <div key={index} className={`experience-item ${isExpanded ? "active" : ""}`}>
              <div
                className="experience-header"
                onClick={() => toggleExpand(index)}
              >
                <div className="experience-main">
                  <div className="experience-title-section">
                    <h3 className="experience-title">{exp.title}</h3>
                    <span className="experience-duration">{exp.duration}</span>
                  </div>
                  <div className="experience-meta">
                    <span className="experience-company">
                      <i className="fa-solid fa-building me-1"></i> {exp.company}
                    </span>
                    {exp.location && (
                      <span className="experience-location ms-3">
                        <i className="fa-solid fa-location-dot me-1 text-danger"></i> {exp.location}
                      </span>
                    )}
                  </div>
                </div>
                <div className="expand-icon">
                  <i
                    className={`fas fa-chevron-down ${
                      isExpanded ? "rotated" : ""
                    }`}
                  ></i>
                </div>
              </div>
              {isExpanded && (
                <div className="experience-content">
                  {Array.isArray(exp.description) ? (
                    <div className="experience-points">
                      {exp.description.map((point, pIdx) => (
                        <div key={pIdx} className="experience-description experience-point">
                          <span className="point-bullet">•</span>
                          <span>{renderHighlightedText(point)}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="experience-description">
                      {renderHighlightedText(exp.description)}
                    </p>
                  )}
                  {exp.tags && (
                    <div className="experience-tags">
                      {exp.tags.map((tag, tagIndex) => (
                        <span key={tagIndex} className="experience-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
