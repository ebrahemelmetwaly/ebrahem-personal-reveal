import { profile } from "../data/portfolioData.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span>© {new Date().getFullYear()} {profile.name} — Frontend Developer (React.js), Egypt</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
