import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { services } from "../data/portfolioData.js";

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <SectionHeading eyebrow="04 — Services" title="What I can build" />
        <div className="services-grid">
          {services.map((service, index) => (
            <Reveal as="article" className="service-card" key={service.title}>
              <b>{String(index + 1).padStart(2, "0")}</b>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
