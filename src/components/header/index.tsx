
import React, { useEffect, useState } from "react";
import "./style.scss";

function Header() {
  const [isScrolled, setScrolled] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(window.innerWidth <= 992); // Detect if mobile
  const [isCollapsedOpen, setIsCollapsedOpen] = useState<boolean>(false);

  // Scroll effect to update the state when user scrolls the page
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Detect window size to handle mobile/desktop responsiveness
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 992);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Ensure the collapse state is reset after selecting an item
  const handleNavItemClicked = () => {
    if (isMobile) {
      setIsCollapsedOpen(false);
      const collapse = document.getElementById("navbarNav");
      if (collapse) {
        collapse.classList.remove("show"); // Close the Bootstrap collapse
      }
    }
  };

  return (
    <nav className={`navbar navbar-expand-lg pt-lg-4 fixed-top px-lg-5 ${isScrolled ? "scrolled" : ""}`}>
      <div className="container-fluid px-lg-5">
        <a className="navbar-brand" href="#">
          <img src="/applogo.png" className="navbar-logo" alt="Logo" />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded={isCollapsedOpen ? "true" : "false"}
          aria-label="Toggle navigation"
          onClick={() => setIsCollapsedOpen(!isCollapsedOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse bg-lg-dark common-txt-font" id="navbarNav">
          <ul className="navbar-nav flex-grow-1">
            <li className="nav-item ms-lg-auto px-3">
              <a
                className="nav-link head-text-color rounded-pill"
                aria-current="page"
                href="https://customize.luckystargold.com/"
                target="_blank"
                onClick={handleNavItemClicked} // Close the collapse on click
              >
                Create My Own
              </a>
            </li>
            <li className="nav-item px-3">
              <a
                className="nav-link head-text-color rounded-pill"
                href="https://store.luckystargold.com/Contactus"
                target="_blank"
                onClick={handleNavItemClicked} // Close the collapse on click
              >
                Contact Us
              </a>
            </li>
            <li className="nav-item px-3">
              <a
                className="nav-link head-text-color rounded-pill"
                href="https://store.luckystargold.com/"
                target="_blank"
                onClick={handleNavItemClicked} // Close the collapse on click
              >
                Store Gold
              </a>
            </li>
            <li className="nav-item px-3">
              <a
                className="nav-link head-text-color rounded-pill"
                href="https://digigold.luckystargold.com/"
                target="_blank"
                onClick={handleNavItemClicked} 
              >
                Digital Gold
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;
