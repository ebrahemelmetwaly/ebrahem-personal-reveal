import { profile } from "../data/portfolioData.js";

export default function Navbar() {
  return (
    <>
      <header className="nav">
        <a className="brand" href="#home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="m8 8-4 4 4 4M16 8l4 4-4 4" />
            </svg>
          </span>
          {profile.name}
        </a>
        <nav className="links" aria-label="Primary navigation">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a className="cta" href="#contact">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>
      </nav>
    </>
  );
}
