import React from "react";
import "./style.scss";

function VideoSection() {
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
      {/* <Header /> */}

      <div className="Home-videoHover d-flex flex-column gap-0">
        <img className="Home-videoHover-img" src="/gold.png" alt="Overlay" />
        <h3 className="banner-text fw-bold">Making Charge</h3>
        <div className="banner-subtext">
          Craft Gold Jewelery With Zero <br />
          Making Charges!
        </div>
        <button className="home-btn p-2 px-4 rounded-pill align-self-start">Get in Touch</button>
      </div>
    </div>
  );
}

export default VideoSection;
