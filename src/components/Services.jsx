import { services } from "../data";

export default function Services() {
  return (
    <section className="services section-dark" id="services">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow eyebrow-orange">What we do / 01</p>
            <h2>We make brands<br />impossible to ignore.</h2>
          </div>
          <p className="section-intro">
            From the first spark to the final detail, we connect strategy and
            creativity to help brands find their voice and place in culture.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}