import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { processSteps } from "../data/portfolioData.js";

export default function Process() {
  return (
    <section className="section" id="process">
      <div className="wrap">
        <SectionHeading eyebrow="06 — Process" title="How I work" />
        <div className="process-grid">
          {processSteps.map((step, index) => (
            <Reveal as="article" className="process-card" key={step.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
