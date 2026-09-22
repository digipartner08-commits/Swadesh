import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";
import "../styles/project-detail.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  // Amenities View More / View Less
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const [showAllGallery, setShowAllGallery] = useState(false);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    const elements = document.querySelectorAll(".pd-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("pd-show");
          } else {
            entry.target.classList.remove("pd-show");
          }
        });
      },
      { threshold: 0.18 },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [slug]);

  // =========================================
  // PROJECT NOT FOUND
  // =========================================

  if (!project) {
    return (
      <>
        <Navbar />

        <section className="pd-not-found">
          <div className="container">
            <p className="pd-badge">Project Not Found</p>

            <h1>This project page is not available.</h1>

            <Link to="/" className="pd-btn pd-btn-primary">
              Back to Home
            </Link>
          </div>
        </section>

        <Footer />
      </>
    );
  }

  // =========================================
  // AMENITIES
  // =========================================

  const amenities = project.highlights || [];

  const visibleAmenities = showAllAmenities
    ? amenities
    : amenities.slice(0, 6);

  return (
    <>
      <Navbar />

      <div className="pd-page">

        {/* =========================================
            HERO
        ========================================= */}

        <section className="pd-hero">
          <div className="pd-hero-image-wrap">
            <img
              src={project.image}
              alt={project.title}
              className="pd-hero-image"
            />
          </div>

          <div className="pd-hero-overlay"></div>

          <div className="container pd-hero-content">
            <div className="pd-hero-inner pd-reveal pd-up">

              <Link to="/" className="pd-back-link">
                Back to Projects
              </Link>

              <p className="pd-eyebrow">
                {project.type}
              </p>

              <h1>{project.title}</h1>

              <div className="pd-location">
                <span>{project.location}</span>
              </div>

              <p className="pd-hero-text">
                {project.description}
              </p>

            </div>
          </div>
        </section>


        {/* =========================================
            PROJECT OVERVIEW
        ========================================= */}

        <section
          className="pd-section"
          id="project-overview"
        >
          <div className="container pd-overview-grid">

            <div className="pd-overview-left pd-reveal pd-left">

              <p className="pd-section-tag">
                About Project
              </p>

              <h2 className="pd-section-title">
                <span className="pd-line"></span>
                A premium address designed for modern families
              </h2>

              <p className="pd-section-text">
                {project.longDescription ||
                  project.description}
              </p>

            </div>


            <div className="pd-overview-right pd-reveal pd-right">

              <div className="pd-spec-card luxury">
                <h4>Configuration</h4>
                <p>{project.config}</p>
              </div>

              <div className="pd-spec-card luxury">
                <h4>Total Units</h4>
                <p>{project.units} Units</p>
              </div>

              <div className="pd-spec-card luxury">
                <h4>Area</h4>
                <p>
                  {project.area ||
                    "Premium Planning"}
                </p>
              </div>

            </div>

          </div>
        </section>


        {/* =========================================
            AMENITIES
            FIRST 6 = 3 x 2
            VIEW MORE = ALL
        ========================================= */}

        <section className="pd-section pd-section-soft">
          <div className="container">

            <div className="pd-section-head center">

              <p className="pd-section-tag">
                Amenities
              </p>

              <h2 className="pd-section-title">
                Crafted for{" "}
                <span>Luxury Living</span>
              </h2>

              <p className="pd-section-text pd-highlight-intro">
                Every detail is thoughtfully planned
                to deliver comfort, elegance, and a
                refined lifestyle experience.
              </p>

            </div>


            {/* AMENITIES GRID */}

            <div className="pd-highlights-grid premium-highlights">

              {visibleAmenities.map((item, index) => (

                <div
                  key={index}
                  className="pd-highlight-card"
                >

                  <div className="pd-highlight-count">
                    {String(index + 1).padStart(2, "0")}
                  </div>


                  <div className="pd-highlight-content">

                    <h3>{item}</h3>

                    <p>
                      Designed to enhance everyday
                      living with premium planning
                      and thoughtful execution.
                    </p>

                  </div>

                </div>

              ))}

            </div>


            {/* VIEW MORE BUTTON */}

            {amenities.length > 6 && (
              <div className="pd-amenities-more-wrap">

                <button
                  type="button"
                  className="pd-amenities-more-btn"
                  onClick={() =>
                    setShowAllAmenities(
                      (prev) => !prev,
                    )
                  }
                >

                  <span>
                    {showAllAmenities
                      ? "View Less"
                      : "View More"}
                  </span>

                  <span className="pd-amenities-arrow">
                    {showAllAmenities
                      ? "↑"
                      : "↓"}
                  </span>

                </button>

              </div>
            )}

          </div>
        </section>


        {/* =========================================
    GALLERY
========================================= */}

<section className="pd-section">
  <div className="container">

    <div className="pd-section-head center">

      <p className="pd-section-tag">
        Gallery
      </p>

      <h2 className="pd-section-title">
        Visual <span>Experience</span>
      </h2>

      <p className="pd-section-text pd-highlight-intro">
        Explore the spaces, architecture and
        lifestyle experience of the project.
      </p>

    </div>


    {/* GALLERY GRID */}

    <div className="pd-gallery-grid">

      {(showAllGallery
        ? project.gallery
        : (project.gallery || []).slice(0, 6)
      ).map((img, index) => (

        <div
          className="pd-gallery-card"
          key={index}
          onClick={() => {

            document.body.classList.add(
              "gallery-open"
            );

            const lightboxImage =
              document.querySelector(
                ".pd-lightbox-img"
              );

            if (lightboxImage) {
              lightboxImage.src = img;
            }

          }}
        >

          <img
            src={img}
            alt={`${project.title} ${index + 1}`}
          />

          <div className="pd-gallery-overlay">

            <span>
              {String(index + 1).padStart(2, "0")}
            </span>

            <p>
              View Image
            </p>

          </div>

        </div>

      ))}

    </div>


    {/* VIEW MORE */}

    {(project.gallery || []).length > 6 && (
      <div className="pd-gallery-more-wrap">

        <button
          type="button"
          className="pd-gallery-more-btn"
          onClick={() =>
            setShowAllGallery(
              (prev) => !prev
            )
          }
        >

          <span>
            {showAllGallery
              ? "View Less"
              : "View More"}
          </span>

          <span className="pd-gallery-arrow">
            {showAllGallery
              ? "↑"
              : "↓"}
          </span>

        </button>

      </div>
    )}

    
    {/* LIGHTBOX */}

    <div
      className="pd-lightbox"
      onClick={() =>
        document.body.classList.remove(
          "gallery-open"
        )
      }
    >

      <button
        className="pd-lightbox-close"
        onClick={(e) => {

          e.stopPropagation();

          document.body.classList.remove(
            "gallery-open"
          );

        }}
      >
        ×
      </button>

      <img
        className="pd-lightbox-img"
        src=""
        alt="Gallery Preview"
      />

    </div>

  </div>
</section>


        {/* =========================================
            FLOOR PLAN
        ========================================= */}

        <section className="pd-section pd-section-soft pd-floor-luxury">

          <div className="container pd-floor-grid">

            <div className="pd-floor-content">

              <p className="pd-section-tag">
                Floor Plan
              </p>

              <h2 className="pd-section-title">
                Thoughtfully planned{" "}
                <span>premium spaces</span>
              </h2>

              <p className="pd-section-text">
                Explore layouts designed for
                better comfort, smart space usage,
                and a refined living experience.
              </p>


              <div className="pd-floor-points">

                <div>
                  Smart Space Planning
                </div>

                <div>
                  Comfort-Focused Layout
                </div>

                <div>
                  Premium Living Flow
                </div>

              </div>

            </div>


            <div
              className="pd-floor-card"

              onMouseMove={(e) => {

                const img =
                  e.currentTarget.querySelector(
                    ".pd-floor-image",
                  );

                const rect =
                  e.currentTarget.getBoundingClientRect();

                const x =
                  ((e.clientX - rect.left) /
                    rect.width) *
                  100;

                const y =
                  ((e.clientY - rect.top) /
                    rect.height) *
                  100;

                if (img) {

                  img.style.transformOrigin = `${x}% ${y}%`;

                  img.style.transform =
                    "scale(1.75)";

                }

              }}

              onMouseLeave={(e) => {

                const img =
                  e.currentTarget.querySelector(
                    ".pd-floor-image",
                  );

                if (img) {

                  img.style.transformOrigin =
                    "center center";

                  img.style.transform =
                    "scale(1)";

                }

              }}
            >

              <div className="pd-floor-frame">

                <img
                  src={
                    project.planImage ||
                    project.image
                  }
                  alt={project.title}
                  className="pd-floor-image"
                />

              </div>

              <div className="pd-floor-badge">
                Hover to Zoom
              </div>

            </div>

          </div>

        </section>


        {/* =========================================
            LOCATION
        ========================================= */}

        <section className="pd-section">

          <div className="container">

            <div className="pd-section-head center pd-reveal pd-up">

              <p className="pd-section-tag">
                Location
              </p>

              <h2 className="pd-section-title">
                Well Connected{" "}
                <span>Prime Address</span>
              </h2>

              <p className="pd-section-text pd-location-intro">
                Enjoy a location that offers daily
                convenience, strong connectivity,
                and a comfortable lifestyle for
                modern families.
              </p>

            </div>


            <div className="pd-location-grid">

              <div className="pd-location-card pd-reveal pd-left">

                <p className="pd-location-label">
                  Project Address
                </p>

                <h3>
                  {project.location}
                </h3>

                <p>
                  Strategically positioned in a
                  fast-growing area with smooth
                  access to key city routes,
                  lifestyle needs, and essential
                  services.
                </p>


                <div className="pd-location-points">

                  <div className="pd-location-point">

                    <div className="pd-location-icon">
                      ✓
                    </div>

                    <span>
                      Easy city connectivity
                    </span>

                  </div>


                  <div className="pd-location-point">

                    <div className="pd-location-icon">
                      ✓
                    </div>

                    <span>
                      Nearby schools and hospitals
                    </span>

                  </div>


                  <div className="pd-location-point">

                    <div className="pd-location-icon">
                      ✓
                    </div>

                    <span>
                      Peaceful residential
                      surroundings
                    </span>

                  </div>


                  <div className="pd-location-point">

                    <div className="pd-location-icon">
                      ✓
                    </div>

                    <span>
                      Strong future growth potential
                    </span>

                  </div>

                </div>

              </div>


              <div className="pd-map-card pd-reveal pd-right">

                {project.mapEmbed ? (

                  <iframe
                    src={project.mapEmbed}
                    title={`${project.title} Location`}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>

                ) : (

                  <div className="pd-map-placeholder">

                    <div className="pd-map-pin">
                      📍
                    </div>

                    <h3>
                      {project.location}
                    </h3>

                    <p>
                      Google Map embed can be
                      added here for this project.
                    </p>

                  </div>

                )}

              </div>

            </div>

          </div>

        </section>


        {/* =========================================
            CTA
        ========================================= */}

        <section className="pd-cta">

          <div className="container">

            <div className="pd-cta-box pd-reveal pd-up">

              <p className="pd-section-tag">
                Let’s Connect
              </p>

              <h2>
                Interested in{" "}
                {project.title}?
              </h2>

              <p>
                Discover a better lifestyle with
                premium design, trusted quality,
                and a modern residential
                experience.
              </p>


              <div className="pd-hero-actions center">

                <a
                  href="/#contact"
                  className="pd-btn pd-btn-primary"
                >
                  Book an Enquiry
                </a>


                <Link
                  to="/"
                  className="pd-btn pd-btn-secondary"
                >
                  View More Projects
                </Link>

              </div>

            </div>

          </div>

        </section>

      </div>

      <Footer />
    </>
  );
}