import React, { useEffect, useRef } from "react";
import "./style.scss";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

function VideoSection() {
  const imgRef = useRef(null);
  const newRef = useRef(null);
  useEffect(() => {
    const img: any = imgRef.current;

    if (img) {
      // GSAP timeline for hover effect
      const hoverAnimation = gsap.timeline({ paused: true });

      hoverAnimation.to(img, {
        scale: 1.3, // Scale up by 30%
        x: 50, // Move right by 50px
        y: -50, // Move up by 50px
        rotation: 15, // Rotate 15 degrees
        opacity: 0.7, // Fade to 70% opacity
        duration: 0.4, // Duration of the animation
        ease: "power3.out", // Easing function
      });

      // GSAP timeline for bounce effect
    }
  }, []);
  return (
    <div className="Home-Parallax1 h-100">
      <video
        loop
        autoPlay={true}
        playsInline
        muted
        className="full-width-video align-bottom"
      >
        <source type="video/mp4" src="/video.mp4" />
      </video>

      <div className="Home-videoHover d-flex flex-column gap-0" ref={newRef}>
        <img
          className="Home-videoHover-img"
          src="/gold.png"
          alt="Overlay"
          ref={imgRef}
        />
        <h3 className="banner-text">Making Charge</h3>
        <div className="banner-subtext">
          Craft Gold Jewelery With Zero <br />
          Making Charges!
        </div>
        <button className="home-btn rounded-pill align-self-start mt-lg-3">
          Visit Store
        </button>
      </div>
    </div>
  );
}

export default VideoSection;
