import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="logo logo-light" href="#home">
              CULTRE BOAT
              <span>CREATIVE STUDIO</span>
            </a>
            <p>Thoughtful design. Meaningful stories. Brands connected to culture.</p>
          </div>

          <div className="footer-links">
            <div>
              <strong>Explore</strong>
              <a href="#services">Services</a>
              <a href="#work">Our work</a>
              <a href="#about">About</a>
            </div>
            <div>
              <strong>Say hello</strong>
              <a href="#contact">Start a project</a>
              <a href="mailto:hello@cultreboat.com">Email us <ArrowUpRight size={13} /></a>
              <a href="#home">Back to top ↑</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} CULTRE BOAT — HOMEPAGE CONCEPT</span>
          <span>DESIGNED FOR A BETTER FIRST IMPRESSION</span>
        </div>
      </div>
    </footer>
  );
}