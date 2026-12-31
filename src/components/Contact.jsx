import { useState } from "react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { profile } from "../data/portfolioData.js";

const contactLinks = [
  { title: "GitHub", detail: "Projects and open-source work", href: profile.github },
  { title: "LinkedIn", detail: "Experience and professional contact", href: profile.linkedin },
  { title: "Portfolio", detail: "The current live portfolio", href: profile.portfolio },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const copyMessage = async (event) => {
    event.preventDefault();
    const message = `Hello Ebrahem,\n\n${form.message}\n\nName: ${form.name}\nEmail: ${form.email}`;
    try {
      await navigator.clipboard.writeText(message);
      setStatus("Message copied. Paste it into LinkedIn to send it.");
    } catch {
      setStatus("Copy was blocked by the browser. Please message me on LinkedIn.");
    }
  };

  return (
    <section className="section" id="contact">
      <div className="wrap">
        <SectionHeading
          eyebrow="07 — Contact"
          title={<>Let&apos;s build<br />something real</>}
          subtitle="Have a project, internship, or collaboration in mind? Reach me through GitHub or LinkedIn, or prepare your message below."
        />
        <div className="contact-grid">
          <Reveal className="contact-links">
            {contactLinks.map((link) => (
              <a className="contact-link" href={link.href} target="_blank" rel="noreferrer" key={link.title}>
                <div><b>{link.title}</b><small>{link.detail}</small></div>
                <span>↗</span>
              </a>
            ))}
          </Reveal>
          <Reveal as="form" className="panel contact-form" onSubmit={copyMessage}>
            <label>
              Your name
              <input name="name" autoComplete="name" required placeholder="Your name" value={form.name} onChange={updateField} />
            </label>
            <label>
              Your email
              <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" value={form.email} onChange={updateField} />
            </label>
            <label>
              Your message
              <textarea name="message" rows="5" required placeholder="Tell me about your project..." value={form.message} onChange={updateField} />
            </label>
            <div className="form-actions">
              <button className="button primary" type="submit">Copy message</button>
              <a className="button secondary" href={profile.linkedin} target="_blank" rel="noreferrer">
                Continue on LinkedIn ↗
              </a>
            </div>
            <p className="form-status" role="status" aria-live="polite">{status}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
