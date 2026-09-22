import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  HiOutlineMenuAlt3,
  HiOutlineX,
} from "react-icons/hi";

import { projects } from "../data/projects";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);

  const projectsRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* Close mega menu when clicking outside */
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        projectsRef.current &&
        !projectsRef.current.contains(event.target)
      ) {
        setProjectsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  const closeMenu = () => {
    setOpen(false);
    setProjectsOpen(false);
  };

  return (
    <header
      className={`navbar ss-navbar ${
        scrolled ? "scrolled" : ""
      }`}
    >
      <div className="container nav-inner">

        {/* LOGO */}
        <Link
          to="/"
          className="brand"
          onClick={closeMenu}
        >
          <img
            src="/assets/logo.png"
            alt="Swadesh Developer"
          />
        </Link>

        {/* NAVIGATION */}
        <nav className={`nav-links ${open ? "active" : ""}`}>

          {/* HOME */}
          <a
            href="/#home"
            onClick={closeMenu}
          >
            Home
          </a>

          {/* ABOUT */}
          <a
            href="/#about"
            onClick={closeMenu}
          >
            About
          </a>

          {/* PROJECTS */}
          <div
            ref={projectsRef}
            className={`nav-projects ${
              projectsOpen ? "projects-open" : ""
            }`}
          >

            <button
              type="button"
              className="projects-trigger"
              onClick={() =>
                setProjectsOpen((prev) => !prev)
              }
            >
              <span>Projects</span>

              <span
                className={`projects-chevron ${
                  projectsOpen ? "rotate" : ""
                }`}
              >
                ⌄
              </span>
            </button>

            {/* MEGA MENU */}
            <div className="projects-mega-menu">

              <div className="projects-mega-inner">

                {/* LEFT */}
                <div className="projects-mega-intro">

                  <span className="projects-mega-label">
                    OUR PROJECTS
                  </span>

                  <h3>
                    Signature
                    <br />
                    <span>Developments</span>
                  </h3>

                  <p>
                    Explore our thoughtfully designed
                    residential developments.
                  </p>

                  <a
                    href="/#projects"
                    className="projects-view-all"
                    onClick={closeMenu}
                  >
                    View All Projects
                    <span>→</span>
                  </a>

                </div>

                {/* RIGHT PROJECTS */}
                <div className="projects-mega-list">

                  {projects.map((project, index) => (
                    <Link
                      key={project.id}
                      to={`/projects/${project.slug}`}
                      className="mega-project-card"
                      onClick={closeMenu}
                    >

                      <div className="mega-project-image">
                        <img
                          src={project.image}
                          alt={project.title}
                        />
                      </div>

                      <div className="mega-project-info">

                        <span className="mega-project-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <div>
                          <h4>
                            {project.title}
                          </h4>

                          <p>
                            {project.location}
                          </p>
                        </div>

                      </div>

                      <span className="mega-project-arrow">
                        →
                      </span>

                    </Link>
                  ))}

                </div>

              </div>

            </div>

          </div>

          {/* CONTACT */}
          <a
            href="/#contact"
            onClick={closeMenu}
          >
            Contact
          </a>

          {/* BOOK VISIT */}
          <a
            href="/#contact"
            className="btn btn-gold"
            onClick={closeMenu}
          >
            Book Visit
          </a>

        </nav>

        {/* MOBILE MENU */}
        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? (
            <HiOutlineX />
          ) : (
            <HiOutlineMenuAlt3 />
          )}
        </button>

      </div>
    </header>
  );
}