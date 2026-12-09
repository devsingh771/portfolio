import React from "react";
import ProjectCard from "./ProjectCard";
import data from "../data/content.json";

export default function Projects() {
  const getImage = (imgName) => {
    try {
      return require(`../assets/${imgName}`);
    } catch (e) {
      try {
        return require("../assets/project-img-2.jpg");
      } catch (err) {
        return null;
      }
    }
  };

  return (
    <div className="container-fluid projectsdiv" id="projects">
      <div className="text-center mb-4">
        <h1>📂 Highlighted Projects</h1>
        <p className="text-muted">Clinical AI platforms, Playwright automation frameworks, agentic AI apps, and CI/CD pipelines</p>
      </div>

      {data.projects.map((project, index) => (
        <ProjectCard
          key={index}
          {...project}
          img={getImage(project.img)}
        />
      ))}
    </div>
  );
}
