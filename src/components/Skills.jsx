import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { skillGroups } from "../data/portfolioData.js";

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <SectionHeading
          eyebrow="03 — Skills"
          title="My toolbox"
          subtitle="The tools I use to design, build, test, and ship complete products."
        />
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <Reveal as="article" className="panel skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="chips">
                {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
