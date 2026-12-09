import React from "react";
import data from "../data/content.json";

const categoryIcons = {
  Languages: "fa-solid fa-code",
  "Test Automation": "fa-solid fa-vial-circle-check",
  "QA & API Testing": "fa-solid fa-bug-slash",
  "AI & LLM": "fa-solid fa-brain",
  "Cloud & Tools": "fa-solid fa-cloud",
};

export default function Skills() {
  const { tech_stack } = data;

  return (
    <div className="container-fluid skillsdiv" id="skills">
      <div className="text-center py-4">
        <h1>🛠️ My Tech Stack</h1>
        <p className="text-muted">Core technologies, frameworks, cloud services, and tools I use in production</p>
      </div>
      <div className="row justify-content-center">
        {tech_stack.map((group, index) => (
          <div key={index} className="col-lg-4 col-md-6 mb-4">
            <div className="card techstack-card h-100">
              <div className="card-body">
                <div className="d-flex align-items-center mb-3">
                  <div className="tech-category-icon me-2">
                    <i className={categoryIcons[group.category] || "fa-solid fa-layer-group"}></i>
                  </div>
                  <h5 className="card-title fw-bold mb-0">{group.category}</h5>
                </div>
                <div className="d-flex flex-wrap gap-2 pt-2">
                  {group.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="tech-badge">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
