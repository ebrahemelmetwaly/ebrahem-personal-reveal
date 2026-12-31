import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { projects, stats } from "../data/portfolioData.js";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <SectionHeading
          eyebrow="01 — Projects"
          title="Selected work"
          subtitle="Real projects across web, Android, and open source — built to be used, opened, and explored."
        />
        <Reveal className="stats" aria-label="Portfolio highlights">
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </Reveal>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal
              as="a"
              className="project-card"
              href={project.link}
              target="_blank"
              rel="noreferrer"
              key={project.title}
            >
              <div className="project-visual">
                <img src={project.image} alt={project.alt} />
                <b>{String(index + 1).padStart(2, "0")}</b>
              </div>
              <div className="project-body">
                <small>{project.meta}</small>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="chips">
                  {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
                </div>
                <span className="open-link">{project.linkLabel}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
