import React, { useEffect, useRef } from "react";
import "./style.scss";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Col, Container, Row } from "react-bootstrap";

gsap.registerPlugin(ScrollTrigger);

function Section4() {
  const imgRef = useRef(null);
  const textRef = useRef(null);
  const buttonRef = useRef(null);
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
          start: "top 70%", // Trigger animation when element is 80% from the top
          end: "top 30%", // End animation when element is 30% from the top
          scrub: true, // Sync animation with scroll position
        },
        ease: "power3.out", // Animation easing
        duration: 1.5, // Duration of the animation
      }
    );

    gsap.fromTo(
      buttonRef.current,
      { x: "-100%", opacity: 0 }, // Start 30% to the left with opacity 0
      {
        x: "0%", // End at the original position
        opacity: 1, // Fully visible
        duration: 1.5, // Duration of the animation
        ease: "power3.out", // Smooth easing
        scrollTrigger: {
          trigger: buttonRef.current,
          start: "top 100%", // Trigger animation when element is 70% from the top
          end: "top 70%", // End when the top of the button is 50% from the top of the viewport
          scrub: 1, // Smooth animation synced with scroll
        },
      }
    );
  }, []);
  return (
    <section className="section-4 ">
      <video
        loop
        muted
        autoPlay={true}
        playsInline
        className="full-width-video align-bottom"
        style={{ height: "100vh", objectFit: "cover", width: "100%" }}
      >
        <source src="/section4bgvideo.mp4" type="video/mp4" />
      </video>
      <div className="section4-bg">
      
        <Container>
      
          <Row className="g-0">
          <div className="heading-textt">
              <h2 className="purchase-text"> purchase our collection  </h2>
            </div>
            <br />
            <br />
            <Col lg={6} md={6}>
              {/* <br /> */}
              <div
                className="contect-main-div"
                onClick={() =>
                  window.open("https://customize.luckystargold.com/", "_blank")
                }
              >
                <div className="content-sub-divs">
                  <img
                    src="/card-img4.png"
                    className="img-fluid  w-100 align-self-center filter-green hover"
                    alt="Image1"
                  />
                  <br />
                 
                  <h3>Halo No.1 – a full set ring</h3>

                  <h3>
                    40 beautiful, colourless, triple excellent cut diamonds set
                    in a slim band of solid gold.
                  </h3>
                </div>

                <div className="content-sub-divs">
                  <img
                    src="/card-img2.png"
                    className="img-fluid h-50 w-100 align-self-center filter-green hover"
                    alt="Image1"
                  />
                  <br />
                 
                  <h3>Halo No.1 – a full set ring</h3>

                  <h3>
                    40 beautiful, colourless, triple excellent cut diamonds set
                    in a slim band of solid gold.
                  </h3>
                </div>
              </div>
            </Col>
            <Col md={6} lg={6}>
              <div className="contect-main-div">
                <div className="content-sub-divs"
                onClick={() =>
                  window.open("https://customize.luckystargold.com/", "_blank")
                }>
                  <img
                    src="/card-img3.png"
                    className="img-fluid h-50 w-100 align-self-center filter-green hover"
                    alt="Image1"
                  />
                
                 
                  <h3>Halo No.1 – a full set ring</h3>

                  <h3>
                  25 princess-cut diamonds in a pavé setting on a rose gold band.







                  </h3>
                </div>

                <div className="content-sub-divs">
                  <img
                    src="/card-img1.png"
                    className="img-fluid h-25 w-100 align-self-center filter-green hover"
                    alt="Image1"
                  />
                  <br />
                
                  <h3>Halo No.1 – a full set ring</h3>

                  <h3>
                    40 beautiful, colourless, triple excellent cut diamonds set
                    in a slim band of solid gold.
                  </h3>
                </div>
              </div>
              <br />
              
            </Col>
           
          </Row>
          <div className="section4-btn">
              <a href="https://store.luckystargold.com/" target="_blank">
                <button className="defult-btn " ref={buttonRef}>
                  Vist Our Store{" "}
                </button>
              </a>
            </div>
        </Container>
      </div>
    </section>
  );
}

export default Section4;
