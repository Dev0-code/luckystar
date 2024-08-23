import React, { useEffect, useState } from "react";
import "./style.scss";

function Header() {
  const [isScroled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <nav
      className={`navbar navbar-expand-lg  pt-lg-5 fixed-top px-lg-5  ${
        isScroled ? "d-none" : ""
      }`}
    >
      <div className="container-fluid px-lg-5">
        <a className="navbar-brand" href="#">
          <img src="/logo-gold.svg" className="navbar-logo" alt="Logo" />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav flex-grow-1">
            <li className="nav-item ms-auto px-3">
              <a
                className="nav-link  head-text-color rounded-pill"
                aria-current="page"
                href="https://digigold.luckystargold.com/about"
                target="_blank"
              >
                About
              </a>
            </li>
            <li className="nav-item px-3">
              <a
                className="nav-link head-text-color rounded-pill"
                href="https://digigold.luckystargold.com/contact"
                target="_blank"
              >
                Contact Us
              </a>
            </li>
            <li className="nav-item px-3">
              <a
                className="nav-link head-text-color rounded-pill"
                href="https://digigold.luckystargold.com/"
                target="_blank"
              >
                Store
              </a>
            </li>
            <li className="nav-item px-3">
              <a
                className="nav-link head-text-color rounded-pill"
                href="https://master.d3idru9xq6bjpt.amplifyapp.com/"
                target="_blank"
              >
                Customization
              </a>
            </li>
            <li className="nav-item px-3">
              <a
                className="nav-link head-text-color rounded-pill"
                href="https://digigold.luckystargold.com/"
                target="_blank"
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
