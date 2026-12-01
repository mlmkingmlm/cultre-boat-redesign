import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="container about-grid">
        <div className="about-mark" aria-hidden="true">CB.</div>
        <div className="about-content">
          <p className="eyebrow eyebrow-orange">A little about us / 03</p>
          <h2>Creative minds.<br />Curious by nature.</h2>
          <p>
            Cultre Boat is imagined here as an independent creative studio
            bringing together design, public relations and social storytelling.
            We believe the strongest brands are built with clarity, character
            and a genuine connection to culture.
          </p>
          <a className="button button-outline" href="#contact">
            Get to know us <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}