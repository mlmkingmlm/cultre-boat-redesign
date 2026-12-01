import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data";
import ProjectsModal from "./ProjectModal";

export default function Work() {
  const [showModal, setShowModal] = useState(false);
  const slicedArray = projects.slice(0,2)
  return (
    <section className="work-section" id="work">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow eyebrow-orange">Selected work / 02</p>
            <h2>A little of what<br />we do best.</h2>
          </div>
          <p className="section-intro">
            A glimpse into the visual worlds, campaigns and conversations we
            help bring to life.
          </p>
        </div>

        <div className="project-grid">
          {slicedArray.map((project) => (
            <div className="project-card" href="#contact" key={project.title} onClick={() => setShowModal(true)}>
              <img src={project.image} alt={project.alt} loading="lazy" />
                <h3 className="view-more">Click To View More</h3>
              <div className="project-label">
                <span>{project.category}</span>
                <strong>{project.title} <ArrowUpRight size={17} /></strong>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ProjectsModal show={showModal} onHide={()=>{setShowModal(false)}}></ProjectsModal>
    </section>
  );
}