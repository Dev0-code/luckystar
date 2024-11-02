import React, { useEffect, useRef } from "react";
import "./style.scss";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "react-bootstrap";
import { Row, Col } from "antd";

gsap.registerPlugin(ScrollTrigger);
function Section1() {
  const imgRef = useRef(null);
  const elementRef = useRef(null);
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
      elementRef.current,
      { scale: 2, opacity: 0 }, // Start with a large scale and hidden
      {
        scale: 1, // End with normal scale
        opacity: 1, // Fully visible
        scrollTrigger: {
          trigger: elementRef.current,
          start: "top 70%", // Trigger animation when element is 70% from the top
          end: "top 40%", // End animation when element is 50% from the top
          scrub: 1, // Smooth syncing with scroll position
        },
        ease: "power3.out", // Smooth easing
        duration: 1.5, // Slightly longer duration for smoother effect
      }
    );
    gsap.fromTo(
      buttonRef.current,
      { x: "-90%", opacity: 0 }, // Start 30% to the left with opacity 0
      {
        x: "0%", // End at the original position
        opacity: 1, // Fully visible
        duration: 1.5, // Duration of the animation
        ease: "power3.out", // Smooth easing
        scrollTrigger: {
          trigger: buttonRef.current,
          start: "top 100%", // Trigger animation when element is 70% from the top
          end: "top 80%", // End when the top of the button is 50% from the top of the viewport
          scrub: 2, // Smooth animation synced with scroll
        },
      }
    );
  }, []);
  return (
    <section className="section-1">
      {" "}
      <video
        loop
        autoPlay={true}
        playsInline
        muted
        className="section-1-Video full-width-video align-bottom"
      >
        <source src="/customizejewellery-bg-1.mp4" type="video/mp4" />
      </video>
      <div className="section1-bg">
        <div className="section1-secondDiv"></div>
        <div className="heading-div1 ">
          <h3 className="heding-text">Customize our Collection</h3>
        </div>
        <Container>
          <Row>
            <div className="EmtyDiv"></div>
          </Row>
          <Row>
            <Col xs={0} sm={0} md={2} lg={3}></Col>
            <Col xs={24} sm={12} md={10} lg={9}>
              <div className="ornamans-mai-div">
                <div
                  className="ornamans"
                  onClick={() =>
                    window.open(
                      "https://customize.luckystargold.com/",
                      "_blank"
                    )
                  }
                >
                  <img
                    src="/ring22-gold.svg"
                    color="red"
                    className="img-fluid w-100 h-100 ornamans-1 "
                    alt="Image1"
                  />
                </div>
                <div
                  className="ornamans"
                  onClick={() =>
                    window.open(
                      "https://customize.luckystargold.com/",
                      "_blank"
                    )
                  }
                >
                  <img
                    src="/ring.svg"
                    color="red"
                    className="img-fluid w-100 h-100   ornamans-1 "
                    alt="Image1"
                  />
                </div>
              </div>
            </Col>
            <Col xs={24} sm={12} md={10} lg={9}>
              <div className="ornamans-mai-div">
                <div
                  className="ornamans"
                  onClick={() =>
                    window.open(
                      "https://customize.luckystargold.com/",
                      "_blank"
                    )
                  }
                >
                  <img
                    src="/neclace-gold.svg"
                    color="red"
                    className="img-fluid w-100 h-100  ornamans-1 "
                    alt="Image1"
                  />
                </div>
                <div
                  className="ornamans"
                  onClick={() =>
                    window.open(
                      "https://customize.luckystargold.com/",
                      "_blank"
                    )
                  }
                >
                  <img
                    src="/bangle-gold.svg"
                    color="red"
                    className="img-fluid w-100 h-100   ornamans-1"
                    alt="Image1"
                  />
                </div>
              </div>
            </Col>
            <Col xs={0} sm={0} md={2} lg={3}></Col>
          </Row>
          <div className="ornamans-imgg">
            <Row gutter={{ xs: 2, sm: 4, md: 6, lg: 20, xl: 10 }}>
              <Col md={6} sm={6} lg={6}>
                <img
                  src="/bangle.png"
                  color="red"
                  className="oranamens-img"
                  alt="Image1"
                />
              </Col>
              <Col md={6} sm={6} lg={6}>
                <img
                  src="/chainn.png"
                  color="red"
                  className="oranamens-img"
                  alt="Image1"
                />
              </Col>
              <Col md={6} sm={6} lg={6}>
                <img
                  src="/neclease.png"
                  color="red"
                  className="oranamens-img"
                  alt="Image1"
                />
              </Col>
              <Col md={6} sm={6} lg={6}>
                <img
                  src="/thickbangle.png"
                  color="red"
                  className="oranamens-img"
                  alt="Image1"
                />
              </Col>
            </Row>
          </div>
        </Container>
        <br />
        <button
          className="custemize-btn-section-1 "
          onClick={() =>
            window.open("https://customize.luckystargold.com/", "_blank")
          }
        >
          Customize jewellery
        </button>
      </div>
    </section>
  );
}

export default Section1;
