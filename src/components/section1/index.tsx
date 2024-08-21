import React, { useEffect, useRef } from "react";
import "./style.scss";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
function Section1() {
  const imgRef = useRef(null);
  const elementRef = useRef(null);
  useEffect(() => {
    gsap.fromTo(
      imgRef.current,
      { y: 200, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: imgRef.current,
          start: "top 100%",
          end: "top 20%",
          scrub: 2,
          markers: false,
        },
      }
    );
    gsap.fromTo(
      elementRef.current,
      { scaleX: 2, opacity: 0 }, // Start with a large width and hidden
      {
        scaleX: 1, // End with normal width
        opacity: 1, // Fully visible
        scrollTrigger: {
          trigger: elementRef.current,
          start: "top 80%", // Trigger animation when element is 80% from the top
          end: "top 30%", // End animation when element is 30% from the top
          scrub: true, // Sync animation with scroll position
        },
        ease: "power3.out", // Animation easing
        duration: 1, // Duration of the animation
      }
    );
  }, []);
  return (
    <section className="section-1">
      <div
        className="container section-padding"
        ref={imgRef}
        style={{ overflow: "hidden" }}
      >
        <h3 className="text-center section-1-title fw-bold">
          Customize Our <br className="d-none d-lg-block" /> Collection
        </h3>
        <div className="row mt-lg-5 pt-lg-5  mx-auto px-lg-5" ref={elementRef}>
          <div className="col-lg-3 d-flex justify-content-center box-main align-items-center p-lg-4">
            <img
              src="/ring22-gold.svg"
              color="red"
              className="img-fluid w-75 align-self-center filter-green hover"
              alt="Image1"
            />
            <img
              src="/ring22.svg"
              className="img-fluid w-75 align-self-center  filter-green active"
              alt="Image1"
            />
          </div>
          <div className="col-lg-3 d-flex justify-content-center box-main align-items-center p-lg-4">
            <img
              src="/ring.svg"
              className="img-fluid w-75 align-self-center filter-green hover"
              alt="Image1"
            />
            <img
              src="/ring-white.svg"
              className="img-fluid w-75 align-self-center filter-green active"
              alt="Image1"
            />
          </div>
          <div className="col-lg-3 d-flex justify-content-center box-main align-items-center p-lg-4">
            <img
              src="/neclace-gold.svg"
              className="img-fluid w-75 align-self-center filter-green hover"
              alt="Image1"
            />
            <img
              src="/neclace.svg"
              className="img-fluid w-75 align-self-center filter-green active"
              alt="Image1"
            />
          </div>
          <div className="col-lg-3 d-flex justify-content-center box-main align-items-center p-lg-4">
            <img
              src="/bangle-gold.svg"
              className="img-fluid w-75 align-self-center filter-green hover"
              alt="Image1"
            />
            <img
              src="/bangle.svg"
              className="img-fluid w-75 align-self-center filter-green active"
              alt="Image1"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section1;
