import React, { useEffect, useRef } from "react";
import "./App.scss";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "./components/header";
import VideoSection from "./components/video-section";
import Section1 from "./components/section1";
import Section2 from "./components/section2";
import Section3 from "./components/section3";
import Section4 from "./components/section4";
import Footer from "./components/footer";
gsap.registerPlugin(ScrollTrigger);

function App() {
  return (
    <main className="bg-dark">
      <Header />
      <VideoSection />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Footer />
    </main>
  );
}

export default App;
