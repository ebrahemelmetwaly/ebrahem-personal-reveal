import Reveal from "./Reveal.jsx";

export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <>
      <Reveal as="p" className="eyebrow">{eyebrow}</Reveal>
      <Reveal as="h2" className="section-title">{title}</Reveal>
      {subtitle ? <Reveal as="p" className="section-sub">{subtitle}</Reveal> : null}
    </>
  );
}
