import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <p className="eyebrow">Cultre Boat — Independent creative studio · India</p>

        <div className="hero-grid">
          <div className="hero-content">
            <h1>
              We make
              <br />
              brands people
              <br />
              <em>remember.</em>
            </h1>
            <p className="hero-copy">
              Cultre Boat is a creative studio helping ambitious brands stand out.
              We bring together brand design, public relations and social storytelling
              to turn ideas into meaningful connections.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore our work <ArrowUpRight size={16} />
              </a>
              <a className="button button-outline" href="#services">
                What we do <ArrowDown size={15} />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1400&q=85"
              alt="Creative art direction and editorial installation"
            />
            <span className="visual-number">01</span>
            <span className="visual-caption">Strategy · Design · Culture</span>
          </div>
        </div>
      </div>
    </section>
  );
}