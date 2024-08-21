import React, { useEffect, useRef } from "react";
import img1 from "../../assets/images/box.png";
import "./style.scss";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ModelViewer from "../3d/view";
import { BraceletModel } from "../3d/Bracelet";
import { Canvas } from "@react-three/fiber";
gsap.registerPlugin(ScrollTrigger);
function Section2() {
  const imgRef = useRef(null);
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
  }, []);
  return (
    <section className="section-2">
      <div ref={imgRef} className="container section-padding">
        <div className="row">
          <div className="col-lg-5 d-flex flex-column justify-content-center">
            <div>
              <h3 className="fw-bold">
                Make Your <br /> Own Jwellery
              </h3>
              <p className="mt-lg-4">
                If you've ever seen a piece of jewelry in an old photo or online
                that you wished you could own, now you can make it a reality.
                Simply send us the image, and we'll craft the jewelry exactly to
                your liking. Whether it's a vintage design, a modern piece, or
                something entirely unique, we'll bring your vision to life,
                ensuring it fits your style and needs perfectly. With our custom
                service, you can wear the jewelry you've always dreamed of,
                tailored just for you.
              </p>
            </div>
            <img
              src="/gold-oldpaper.png"
              className="img-fluid w-100"
              alt="Bracelet"
            />
          </div>
          <div className="col-lg-7">
            {/* <ModelViewer modelUrl="/bracelet.glb" /> */}
            {/* <div className="row">
              <div className="col-lg-7">
              
              </div>
              <div className="col-lg-5 d-flex align-items-center">
                <img
                  src="/gold-oldpaper.png"
                  className="img-fluid"
                  alt="Bracelet"
                />
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section2;
