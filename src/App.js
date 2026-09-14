import React from "react";
import Navbar from "./components/Navbar";
import Tagline from "./components/Tagline";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Connect from "./components/Connect";
import { Element } from "react-scroll";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Element name="home">
        <Tagline />
      </Element>

      <Element name="about">
        <About />
      </Element>

      <Element name="experience">
        <Experience />
      </Element>

      <Element name="projects">
        <Projects />
      </Element>

      <Element name="skills">
        <Skills />
      </Element>

      <Element name="education">
        <Education />
      </Element>

      <Element name="contact">
        <Connect />
      </Element>
    </div>
  );
}

export default App;
