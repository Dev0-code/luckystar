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
      const bounceAnimation = gsap.timeline({ paused: true });

      bounceAnimation
        .to(img, {
          y: -10, // Move slightly up
          duration: 0.1,
          ease: "power1.in",
        })
        .to(img, {
          y: 10, // Move slightly down
          duration: 0.1,
          ease: "power1.out",
        })
        .to(img, {
          y: -5, // Slight bounce up
          duration: 0.1,
          ease: "power1.in",
        })
        .to(img, {
          y: 5, // Slight bounce down
          duration: 0.1,
          ease: "power1.out",
        })
        .to(img, {
          y: 0, // Reset position
          duration: 0.1,
          ease: "power1.out",
        });

      // Event listeners for hover effects
      img.addEventListener("mouseover", () => {
        hoverAnimation.play(); // Play hover animation
        bounceAnimation.pause(); // Pause bounce animation when hovered
      });

      img.addEventListener("mouseout", () => {
        hoverAnimation.reverse(); // Reverse hover animation
        bounceAnimation.restart(); // Restart bounce animation on mouse out
      });

    //   gsap.fromTo(
    //     newRef.current,
    //     { y: 0, opacity: 0 },
    //     {
    //       y: 0,
    //       opacity: 1,
    //       ease: "power3.out",
    //       scrollTrigger: {
    //         trigger: newRef.current,
    //         start: "top 40%",
    //         end: "top 0%",
    //         scrub: 2,
    //         markers: false,
    //       },
    //     }
    //   );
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
        <h3 className="banner-text fw-bold">Making Charge</h3>
        <div className="banner-subtext">
          Craft Gold Jewelery With Zero <br />
          Making Charges!
        </div>
        <button className="home-btn p-2 px-4 rounded-pill align-self-start">
          Get in Touch
        </button>
      </div>
    </div>
  );
}

export default VideoSection;
