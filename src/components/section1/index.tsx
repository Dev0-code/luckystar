import React, { useEffect, useRef } from "react";
import "./style.scss";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// import VideoSection from "../video-section";
import { Col, Container, Row } from "react-bootstrap";
gsap.registerPlugin(ScrollTrigger);
function Section1() {
  const imgRef = useRef(null);
  const elementRef = useRef(null);
  const buttonRef = useRef(null);
  // const staticOrnamants = [
  //   "/bangle.png",
  //   "/chainn.png",
  //   "/neclease.png",
  //   "thickbangle.png",
  // ];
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
        className="full-width-video align-bottom"
        style={{ height: "100vh", objectFit: "cover", width: "100%" }}
      >
        <source src="/VideoSection2.mov" type="video/mp4" />
        {/* Your browser does not support the video tag. */}
      </video>
      <div className="section1-bg">
        <div className="chat-icon">
          <img
            className=""
            src="/phone.png"
            alt="overlay"
            style={{ width: "100px", height: "50px" }}
          />
        </div>
        <Container>
          <Row>
          <div className="heading-div">
              <h3>CUSTOMIZE OUR COLLECTION</h3>
            </div>
            <Col md={6} sm={6} lg={6}>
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
                    className="img-fluid w-100 h-75 ornamans-1 "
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
                    className="img-fluid w-100 h-75  ornamans-1 "
                    alt="Image1"
                  />
                </div>
              </div>
            </Col>
            <Col md={6} sm={6} lg={6}>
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
                    className="img-fluid w-100 h-75 ornamans-1 "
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
                    className="img-fluid w-100 h-75  ornamans-1"
                    alt="Image1"
                  />
                </div>
              </div>
            </Col>
          </Row>
          <Row>
            <Col>
              <div className="ornamans-imgg">
                <div className="ornamans-img">
                  <img
                    src="/bangle.png"
                    color="red"
                    className="img-fluid w-250 h-50 "
                    alt="Image1"
                  />
                </div>
                <div className="ornamans-img">
                  <img
                    src="/chainn.png"
                    color="red"
                    className="img-fluid w-250 h-50 "
                    alt="Image1"
                  />
                </div>
                <div className="ornamans-img">
                  <img
                    src="/neclease.png"
                    color="red"
                    className="img-fluid w-250 h-50 "
                    alt="Image1"
                  />
                </div>
                <div className="ornamans-img">
                  <img
                    src="/thickbangle.png"
                    color="red"
                    className="img-fluid w-250 h-50 "
                    alt="Image1"
                  />
                </div>
              </div>
            </Col>
          </Row>

          {/* <Row>
            <div className="home-part-section1">
            <div className="ornamans-page">
              <h3 className="text-center  d-none d-lg-block section-1-title">
                Customize Our Collection
              </h3>
              <br />
              <div className="ornamans">
                <Col md={6} > */}
          {/* <div
                  className="  ornamans-1 "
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
                    className="img-fluid w-75 filter-green hover"
                    alt="Image1"
                  />
                </div> */}
          {/* <div
                  className="ornamans-1 "
                  onClick={() =>
                    window.open(
                      "https://customize.luckystargold.com/",
                      "_blank"
                    )
                  }
                >
                  <img
                    src="/ring.svg"
                    className="img-fluid w-75 align-self-center filter-green hover"
                    alt="Image1"
                  />
                </div>
                </Col>









                <Col>
                <div
                  className="ornamans-1 "
                  onClick={() =>
                    window.open(
                      "https://customize.luckystargold.com/",
                      "_blank"
                    )
                  }
                >
                  <img
                    src="/neclace-gold.svg"
                    className="img-fluid w-75 align-self-center filter-green hover"
                    alt="Image1"
                  />
                </div>
                <div
                  className="ornamans-1 "
                  onClick={() =>
                    window.open(
                      "https://customize.luckystargold.com/",
                      "_blank"
                    )
                  }
                >
                  <img
                    src="/bangle-gold.svg"
                    className="img-fluid w-75 align-self-center filter-green hover"
                    alt="Image1"
                  />
                </div>
                </Col>
              </div>
          
            </div>
            
            </div>
          </Row>
          <Row>
            {staticOrnamants.map((item, key) => (
              <Col xs={12} md={3}>
                <div className="oranamens-img">
                  <div className="orrnamans-img-div">
                    <img src={item} alt="" className="ornaments_static" />
                  </div>
                </div>
              </Col>
            ))}
            <br />
            <br />
           
          </Row> */}
        </Container>
        <div className=" custemize-btn ">
          <a href="https://customize.luckystargold.com/" target="_blank">
            <button className="defult-btn " ref={buttonRef}>
              Customize jewellery
            </button>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Section1;
