import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { aboutText, profileFacts } from "../data/portfolioData.js";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <SectionHeading eyebrow="02 — About" title={<>Building clean,<br />working software</>} />
        <div className="about-grid">
          <Reveal as="article" className="panel">
            <span className="availability"><i />Open to opportunities</span>
            {aboutText.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </Reveal>
          <Reveal as="aside" className="panel facts" aria-label="Profile facts">
            {profileFacts.map(([label, value]) => (
              <div className="fact" key={label}><span>{label}</span><b>{value}</b></div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
