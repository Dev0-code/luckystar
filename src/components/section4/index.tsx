import React, { useEffect, useRef } from "react";
import "./style.scss";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Section4() {
  const imgRef = useRef(null);
  const textRef = useRef(null);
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
      textRef.current,
      { scale: 1.5, opacity: 0 }, // Start with larger scale and hidden
      {
        scale: 1, // End with normal scale
        opacity: 1, // Fully visible
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%", // Trigger animation when element is 80% from the top
          end: "top 30%", // End animation when element is 30% from the top
          scrub: true, // Sync animation with scroll position
        },
        ease: "power3.out", // Animation easing
        duration: 1.4, // Duration of the animation
      }
    );
  }, []);
  return (
    <section className="section-4">
      <div
        ref={imgRef}
        className="container section-padding"
        style={{ overflow: "hidden" }}
      >
        <h4 className="text-center fw-bold" ref={textRef}>
          Purchase Our Collection
        </h4>
        <div className="row mt-3 mt-lg-5">
          <div className="col-lg-3 px-0 d-flex flex-column align-items-center  gap-3  text-center  pt-3 ">
            <img src="/card-img1.png" className="w-75" alt="Bracelet" />
            <div className="d-flex flex-column gap-3 gap-lg-5 box py-4 px-4">
              <span>
                Halo No.1 – a full <br />
                set ring.
              </span>
              <span>
                40 beautiful, colourless, triple excellent cut diamonds set in a
                slim band of solid gold.
              </span>
              <span className="price">$334.55</span>
            </div>
          </div>
          <div className="col-lg-3 px-0 d-flex flex-column align-items-center  gap-3 text-center  pt-3 ">
            <img src="/card-img2.png" className="w-75" alt="Bracelet" />
            <div className="d-flex flex-column gap-3 gap-lg-5 box py-4 px-4">
              <span>
                Halo No.1 – a full <br />
                set ring.
              </span>
              <span>
                40 beautiful, colourless, triple excellent cut diamonds set in a
                slim band of solid gold.
              </span>
              <span className="price">$334.55</span>
            </div>
          </div>
          <div className="col-lg-3 px-0 d-flex flex-column align-items-center  gap-3 text-center  pt-3 ">
            <img src="/card-img3.png" className="w-75" alt="Bracelet" />
            <div className="d-flex flex-column gap-3 gap-lg-5 box py-4 px-4">
              <span>
                Halo No.1 – a full <br />
                set ring.
              </span>
              <span>
                40 beautiful, colourless, triple excellent cut diamonds set in a
                slim band of solid gold.
              </span>
              <span className="price">$334.55</span>
            </div>
          </div>
          <div className="col-lg-3 px-0 d-flex flex-column align-items-center  gap-3 text-center  pt-3 ">
            <img src="/card-img4.png" className="w-75" alt="Bracelet" />
            <div className="d-flex flex-column gap-3 gap-lg-5 box py-4 px-4">
              <span>
                Halo No.1 – a full <br />
                set ring.
              </span>
              <span>
                40 beautiful, colourless, triple excellent cut diamonds set in a
                slim band of solid gold.
              </span>
              <span className="price">$334.55</span>
            </div>
          </div>
        </div>
        <div className="d-flex justify-content-center mt-lg-5">
          <button className="home-btn p-2 px-4 rounded-pill align-self-start ">
            Visit Store
          </button>
        </div>
      </div>
    </section>
  );
}

export default Section4;
