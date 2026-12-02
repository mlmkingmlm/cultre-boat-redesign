
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { categories, socialClients } from "../data";
import SocialGallery from "../components/SocialGallery";

export default function Social() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedClient, setSelectedClient] = useState(null);

  const filteredClients =
    activeCategory === "All"
      ? socialClients
      : socialClients.filter(
          (client) => client.category === activeCategory
        );

  return (
    <main className="social-page">

      {/* Hero */}
      <section className="social-hero container-fluid">
        <div className="container">
          <p className="social-eyebrow">
            CULTRE BOAT / SOCIAL
          </p>

          <h1>
            We make brands
            <br />
            <em>impossible</em> to scroll past.
          </h1>

          <div className="row align-items-end mt-4">
            <div className="col-lg-6">
              <p className="social-hero-description">
                A world of creators, campaigns and culture.
                Explore the brands we bring to life through
                social storytelling, thoughtful content and
                visual identity.
              </p>
            </div>

            <div className="col-lg-6 text-lg-end">
              <span className="social-scroll-label">
                SCROLL TO EXPLORE ↓
              </span>
            </div>
          </div>
        </div>
      </section>

      
{/* Social Creative Wall */}
<section className="container-fluid social-banner px-0">
  <div className="social-creative-wall">

    <div className="creative-card creative-main">
      <span className="creative-label">SOCIAL CAMPAIGNS</span>
      <h2>CREATE.<br />CONNECT.<br /><em>INFLUENCE.</em></h2>
      <p>Stories that make people stop scrolling.</p>
    </div>

    <div className="creative-card creative-instagram">
      <span className="social-icon">◎</span>
      <span>INSTAGRAM</span>
      <strong>Visual stories<br />that connect.</strong>
    </div>

    <div className="creative-card creative-reels">
      <span className="reels-icon">▶</span>
      <span>REELS / 01</span>
      <strong>Made to<br />be watched.</strong>
    </div>

    <div className="creative-card creative-content">
      <span>CONTENT STRATEGY</span>
      <strong>Ideas into<br />impact.</strong>
    </div>

    <div className="creative-card creative-bottom">
      <span>THE CULTURE IS ALWAYS MOVING</span>
      <span className="creative-arrow">↗</span>
    </div>

  </div>
</section>


      {/* Portfolio */}
      <section className="social-portfolio container">

        <div className="row align-items-end mb-4">
          <div className="col-lg-7">
            <p className="social-eyebrow">
              THE SOCIAL PORTFOLIO / 01
            </p>

            <h2 className="social-section-title">
              People. Brands. Stories.
            </h2>
          </div>

          <div className="col-lg-4 ms-auto">
            <p className="text-secondary mb-0">
              From fashion and beauty to lifestyle and
              culture, discover the creative worlds
              we've helped shape.
            </p>
          </div>
        </div>

        {/* Category Filters */}
        <div className="d-flex flex-wrap gap-2 social-filters">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`social-filter ${
                activeCategory === category ? "active" : ""
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Client List */}
        <div className="social-client-list">
          {filteredClients.map((client, index) => (
            <button
              type="button"
              key={client.name}
              className="social-client-row"
              onClick={() => setSelectedClient(client)}
            >
              <span className="client-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="client-name">
                {client.name}
              </span>

              <span className="client-category">
                {client.category}
              </span>

              <ArrowUpRight
                className="client-arrow"
                size={26}
              />
            </button>
          ))}

          {filteredClients.length === 0 && (
            <div className="text-center py-5 text-secondary">
              More stories coming soon.
            </div>
          )}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="social-cta container-fluid">
        <div className="container">
          <p className="social-eyebrow">
            LET'S CREATE SOMETHING
          </p>

          <h2>
            Have a story
            <br />
            worth sharing?
          </h2>

          <a href="/#contact" className="social-cta-link">
            Let's talk <ArrowUpRight size={20} />
          </a>
        </div>
      </section>

      {/* Client Gallery */}
      <SocialGallery
        show={Boolean(selectedClient)}
        client={selectedClient}
        onHide={() => setSelectedClient(null)}
      />

    </main>
  );
}
