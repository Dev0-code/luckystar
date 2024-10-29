import React, { useEffect, useRef } from "react";
import img1 from "../../assets/images/box.png";
import "./style.scss";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ModelViewer from "../3d/view";
import { BraceletModel } from "../3d/Bracelet";
import { Canvas } from "@react-three/fiber";
import { Container, Row, Col } from "react-bootstrap";
import { Flex } from "antd";
gsap.registerPlugin(ScrollTrigger);
function Section2() {
  const imgRef = useRef(null);
  const buttonRef = useRef(null);
  const textRef = useRef(null);
  const titleRef = useRef(null);
  const paragraphRef = useRef(null);
  const imageRef = useRef(null);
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
          start: "top 80%",
          end: "top 20%",
          scrub: 2,
          markers: false,
        },
      }
    );

    gsap.fromTo(
      buttonRef.current,
      { x: "90%", opacity: 0 }, // Start 30% to the left with opacity 0
      {
        x: "0%", // End at the original position
        opacity: 1, // Fully visible
        duration: 1.5, // Duration of the animation
        ease: "power3.out", // Smooth easing
        scrollTrigger: {
          trigger: buttonRef.current,
          start: "top 90%", // Trigger animation when element is 70% from the top
          end: "top 80%", // End when the top of the button is 50% from the top of the viewport
          scrub: 2, // Smooth animation synced with scroll
        },
      }
    );

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: textRef.current,
        start: "top 90%", // Start when the top of the section is 80% from the top of the viewport
        end: "top 20%", // End when the top of the section is 20% from the top of the viewport
        scrub: 1,
      },
    });

    tl.fromTo(
      titleRef.current,
      { scale: 2, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.2, ease: "power3.out" }
    )
      .fromTo(
        paragraphRef.current,
        { scale: 2, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: "power3.out" },
        "-=0.6" // Overlap the animation with the previous by 0.6 seconds
      )
      .fromTo(
        imageRef.current,
        { scale: 2, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: "power3.out" },
        "-=0.6" // Overlap the animation with the previous by 0.6 seconds
      );
  }, []);
  return (
    <section className="section-2">
      <video
        loop
        autoPlay={true}
        playsInline
        muted
        className="full-width-video align-bottom"
        style={{ height: "100vh", objectFit: "cover", width: "100%" }}
      >
        <source src="/section2bgvideo.mp4" type="video/mp4" />
      </video>
      <div
        className="sectin2-div"
        onClick={() =>
          window.open("https://customize.luckystargold.com/", "_blank")
        }
      >
        <Container>
          <Row>
            <div className="heading-div">
              <h3>make your own juwellery</h3>
            </div>
            <br />
            <Col sm={12} lg={6} md={6}>
              <div className="main-img1">
                <video
                  loop
                  autoPlay={true}
                  playsInline
                  muted
                  className="full-width-video align-bottom"
                  style={{ height: "70vh", objectFit: "cover", width: "100%" }}
                >
                  <source src="/ladynecklaisvideo.mp4" type="video/mp4" />
                </video>
              </div>
            </Col>
            <Col sm={12} md={6} lg={6}>
              <div className="main-img2">
                <div className="text-div">
                  <h4>Lets see how you can make your own</h4>
                  <p>
                    If you've ever seen a piece of Jewellery in an old photo or
                    online that you wished you could own, now you can make it a
                    reality. Simply send us the image, and we'll craft the
                    Jewellery exactly to your liking.{" "}
                  </p>
                  <p>
                    Whether it's a vintage design, a modern piece, or something
                    entirely unique, we'll bring your vision to life, ensuring
                    it fits your style and needs perfectly.
                  </p>
                  <p>
                    With our custom service, you can wear the Jewellery you've
                    always dreamed of, tailored just for you.
                  </p>
                </div>
                <div className="sub-img-in-main-div">
                  <img src="/ladyphoto.png" className="w-50 h-100 " alt="" />
                  <img
                    src="/ladyphoto2.png"
                    className="img-fluid img-dual w-50 h-100 "
                    alt=""
                  />
                </div>
                <div style={{ display: "flex", alignItems: "center" }}>
                  <button
                    className="defult-btn  btn-responsive-section2  "
                    style={{ flex: 1, padding: "10px" }}
                    onClick={() =>
                      window.open(
                        "https://customize.luckystargold.com/",
                        "_blank"
                      )
                    }
                  >
                    Send Your Design
                  </button>
                  <p
                    className="last-text"
                    style={{ flex: 1, margin: "0 0 0 10px" }}
                  >
                    Do you have a design in mind? We’d love to hear all about
                    it! Share your ideas with us, and we’ll get back to you
                    shortly.
                  </p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </section>
  );
}

export default Section2;
