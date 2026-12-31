import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { journeySteps } from "../data/portfolioData.js";

export default function Journey() {
  return (
    <section className="section" id="journey">
      <div className="wrap">
        <SectionHeading eyebrow="05 — Journey" title="My journey so far" />
        <div className="journey-list">
          {journeySteps.map((step, index) => (
            <Reveal as="article" className="journey-card" key={step.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{step.title}</h3><p>{step.text}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
