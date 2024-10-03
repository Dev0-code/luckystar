import React, { useEffect, useRef } from "react";
import "./style.scss";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "react-bootstrap";
gsap.registerPlugin(ScrollTrigger);

function VideoSection() {
  const newRef = useRef(null);
  const imgRef = useRef(null);
  const titleRef = useRef(null);
  const subtextRef = useRef(null);
  const buttonRef = useRef(null);
  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: newRef.current,
        start: "top top+=50", // Start animation after scrolling 100 pixels
        end: "+=200",
        scrub: 1,
      },
    });

    tl.fromTo(
      imgRef.current,
      { y: 0, opacity: 1 }, // Initially visible
      { y: -50, opacity: 1, duration: 1, ease: "power3.out" } // Slight upward movement
    )
      .fromTo(
        titleRef.current,
        { y: 0, opacity: 1 },
        { y: -50, opacity: 1, duration: 1, ease: "power3.out" },
        "-=0.8"
      )
      .fromTo(
        subtextRef.current,
        { y: 0, opacity: 1 },
        { y: -40, opacity: 1, duration: 1, ease: "power3.out" },
        "-=0.8"
      )
      .fromTo(
        buttonRef.current,
        { y: 0, opacity: 1 },
        { y: -15, opacity: 1, duration: 1, ease: "power3.out" },
        "-=0.8"
      );
  }, []);
  return (
    <section className="section-video">
      <video
        loop
        autoPlay={true}
        playsInline
        muted
        className="full-width-video align-bottom"
        style={{ height: "100vh", width: "100%", objectFit: "cover" }}
      >
        <source type="video/mp4" src="/videosection.mp4" />
      </video>
      <Container>
        <div
          className="section-bg"
          onClick={() =>
            window.open("http://store.luckystargold.com/", "_blank")
          }
        >
          <h3> Making Charge </h3>
          <h4>
            Craft Gold Jewelery With <br />
            Zero Making Charges!
          </h4>
        </div>
        <br />
        <div className=" vist-btn  mt-3 mt-lg-5">
          <a href="https://store.luckystargold.com/" target="_blank">
            <button className="defult-btn " ref={buttonRef}>
              Vist store
            </button>
          </a>
        </div>
      </Container>
    </section>

    // <div className="Home-Parallax1">
    //   <video
    //     loop
    //     autoPlay={true}
    //     playsInline
    //     muted
    //     className="full-width-video align-bottom"
    //     style={{ height: "100vh", objectFit: "cover" }}
    //   >
    //     <source type="video/mp4" src="/goldround.mp4" />
    //   </video>
    //  <Container>
    //     <div
    //       className="  homepage-video"
    //       onClick={() =>
    //         window.open("http://store.luckystargold.com/", "_blank")
    //       }
    //     >
    //       <div className="Home-videoHover" ref={newRef}>
    //         <div className="img1">
    //           <img
    //             className="Home-videoHover-img"
    //             src="rawgold.png"
    //             alt="Overlay"
    //             // ref={imgRef}
    //           />
    //         </div>
    //         <img
    //           className="Home-videoHover-img2"
    //           src="/gold.png"
    //           alt="Overlay"
    //           ref={imgRef}

    //         />

    //         <h3>
    //           Making Charge
    //         </h3>
    //         <h4 >
    //           Craft Gold Jewelery With <br />
    //           Zero Making Charges!
    //         </h4>

    //         {/* <button
    //           className="home-page-btn common-txt-font "
    //           // className="home-page-btn rounded-pill align-self-start mt-lg-3 common-txt-font"
    //           ref={buttonRef}
    //         >
    //           Visit Store
    //         </button> */}
    //       </div>
    //     </div>

    //     </Container>
    //     <div className=" vist-btn  mt-3 mt-lg-5">
    //           <a href="https://customize.luckystargold.com/" target="_blank">
    //             <button className="defult-btn " ref={buttonRef}>
    //               Vist store
    //             </button>
    //           </a>
    //         </div>
    // </div>
  );
}
export default VideoSection;
