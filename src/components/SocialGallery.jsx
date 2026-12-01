
import { useEffect, useState } from "react";
import { Modal, Button } from "react-bootstrap";
import {
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

export default function SocialGallery({ show, onHide, client }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [client]);

  if (!client) return null;

  const images = client.images || [];

  const previousImage = () => {
    setActiveIndex((prev) =>
      (prev - 1 + images.length) % images.length
    );
  };

  const nextImage = () => {
    setActiveIndex((prev) =>
      (prev + 1) % images.length
    );
  };

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      size="xl"
      fullscreen="lg-down"
      backdrop="static"
      keyboard
      dialogClassName="social-gallery-dialog"
    >
      <div className="social-gallery">

        {/* Header */}
        <div className="d-flex align-items-center justify-content-between p-3 p-lg-4">
          <div>
            <span className="social-gallery-eyebrow">
              CULTRE BOAT / SOCIAL PORTFOLIO
            </span>

            <h2 className="text-white fw-bold text-uppercase mb-0 mt-2">
              {client.name}
            </h2>
          </div>

          <Button
            variant="dark"
            className="rounded-circle gallery-close"
            onClick={onHide}
            aria-label="Close gallery"
          >
            <X size={24} />
          </Button>
        </div>

        <div className="social-gallery-divider" />

        {/* Main Image */}
        <div className="gallery-main d-flex align-items-center justify-content-center gap-2 gap-lg-4 p-3">

          <Button
            variant="outline-light"
            className="rounded-circle gallery-arrow"
            onClick={previousImage}
            aria-label="Previous image"
            disabled={images.length <= 1}
          >
            <ChevronLeft />
          </Button>

          <div className="gallery-image-wrapper">
  <a
    href={client.instagramUrl || undefined}
    target="_blank"
    rel="noopener noreferrer"
    className={`gallery-image-link ${
      client.instagramUrl ? "clickable" : ""
    }`}
    aria-label={`Visit ${client.name} Instagram profile`}
    onClick={(e) => {
      if (!client.instagramUrl) e.preventDefault();
    }}
  >
    <img
      src={images[activeIndex]}
      alt={`${client.name} campaign ${activeIndex + 1}`}
      className="gallery-main-image"
    />

    {client.instagramUrl && (
      <span className="instagram-overlay">
        <span>View Instagram Profile</span>
        <span className="instagram-arrow">↗</span>
      </span>
    )}
  </a>
</div>

          <Button
            variant="outline-light"
            className="rounded-circle gallery-arrow"
            onClick={nextImage}
            aria-label="Next image"
            disabled={images.length <= 1}
          >
            <ChevronRight />
          </Button>
        </div>

        {/* Image Counter */}
        <div className="text-center text-white-50 small mt-2">
          {String(activeIndex + 1).padStart(2, "0")}
          {" / "}
          {String(images.length).padStart(2, "0")}
        </div>

        {/* Thumbnails */}
        <div className="gallery-thumbnails d-flex justify-content-center gap-3 p-3">
          {images.map((image, index) => (
            <button
              type="button"
              key={image + index}
              className={`gallery-thumb ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show image ${index + 1}`}
              aria-pressed={activeIndex === index}
            >
              <img src={image} alt="" />
            </button>
          ))}
        </div>

        <p className="text-center text-white-50 small pb-3 mb-0">
          Explore the campaign
        </p>
      </div>
    </Modal>
  );
}
