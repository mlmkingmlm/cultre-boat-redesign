
import { useState } from "react";
import { Modal, Button } from "react-bootstrap";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  EffectCoverflow,
  Pagination,
  Autoplay,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

import { projects } from "../data";

export default function ProjectsModal({ show, onHide }) {
  const [swiperInstance, setSwiperInstance] = useState(null);

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      size="xl"
      fullscreen="lg-down"
      backdrop="static"
      keyboard
      dialogClassName="projects-modal-dialog"
      aria-labelledby="projects-modal-title"
    >
      {/* Modal Header */}
      <Modal.Header className="border-0 px-4 px-lg-5 pt-4 pb-2 d-flex justify-content-between align-items-start">
        <div className="flex-grow-1">
          <p className="small text-uppercase fw-semibold text-warning mb-2">
            Our Portfolio / Selected Work
          </p>

          <Modal.Title
            id="projects-modal-title"
            className="display-6 fw-semibold"
          >
            Explore all projects.
          </Modal.Title>

          <p className="text-secondary mt-2 mb-0">
            A collection of ideas, identities and creative experiences.
          </p>
        </div>

        <Button
          variant="outline-dark"
          className="rounded-circle d-flex align-items-center justify-content-center p-2 ms-3 flex-shrink-0"
          onClick={onHide}
          aria-label="Close projects"
        >
          <X size={22} />
        </Button>
      </Modal.Header>

      {/* Modal Body */}
      <Modal.Body className="px-3 px-lg-5 pt-4 pb-5 overflow-hidden">

        {projects.length > 0 ? (
          <>
            <Swiper
              modules={[EffectCoverflow, Pagination, Autoplay]}
              effect="coverflow"
              grabCursor
              centeredSlides
              slidesPerView="auto"
              loop={projects.length > 2}
              speed={800}
              autoplay={{
                delay: 3500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              coverflowEffect={{
                rotate: 8,
                stretch: 0,
                depth: 180,
                modifier: 1.5,
                slideShadows: true,
              }}
              pagination={{
                clickable: true,
                dynamicBullets: true,
              }}
              onSwiper={setSwiperInstance}
              className="projects-coverflow"
            >
              {projects.map((project, index) => (
                <SwiperSlide
                  key={`${project.title}-${index}`}
                  style={{ width: "min(75vw, 440px)" }}
                >
                  <div className="card border-0 shadow-lg overflow-hidden h-100 rounded-3">
                    <div className="position-relative overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.alt}
                        className="w-100 object-fit-cover"
                        style={{ height: "390px" }}
                        loading="lazy"
                      />

                      <span className="position-absolute top-0 start-0 m-3 badge rounded-pill bg-dark bg-opacity-75 px-3 py-2">
                        {project.category}
                      </span>

                      <span className="position-absolute bottom-0 end-0 m-3 text-white fw-semibold">
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {String(projects.length).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="card-body d-flex justify-content-between align-items-center p-3 p-lg-4">
                      <div>
                        <p className="small text-secondary mb-1">
                          Featured Project
                        </p>
                        <h4 className="fw-semibold mb-0">
                          {project.title}
                        </h4>
                      </div>

                      {/* <ArrowUpRight size={24} /> */}
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Custom Navigation */}
            <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
              <Button
                variant="outline-dark"
                className="rounded-circle p-2"
                onClick={() => swiperInstance?.slidePrev()}
                aria-label="Previous project"
              >
                <ChevronLeft size={22} />
              </Button>

              <span className="small text-secondary">
                Drag or use arrows to explore
              </span>

              <Button
                variant="outline-dark"
                className="rounded-circle p-2"
                onClick={() => swiperInstance?.slideNext()}
                aria-label="Next project"
              >
                <ChevronRight size={22} />
              </Button>
            </div>
          </>
        ) : (
          <p className="text-center text-secondary py-5">
            No projects available yet.
          </p>
        )}
      </Modal.Body>
    </Modal>
  );
}
