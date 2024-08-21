import React from "react";
import "./style.scss";
function Section1() {
  return (
    <section className="section-1">
      <div className="container">
        <h3 className="text-center section-1-title fw-bold">
          Customize Our <br className="d-none d-lg-block" /> Collection
        </h3>
        <div className="row mt-lg-5 pt-lg-5 w-75 mx-auto">
          <div className="col-lg-3 d-flex justify-content-center">
            <img src="/img11.png" className="img-fluid w-75 align-self-center" alt="Image1" />
          </div>
          <div className="col-lg-3 d-flex justify-content-center">
            <img src="/img11-gold.png" className="img-fluid w-75 align-self-center" alt="Image1" />
          </div>
          <div className="col-lg-3 d-flex justify-content-center">
            <img src="/img33.png" className="img-fluid w-75 align-self-center" alt="Image1" />
          </div>
          <div className="col-lg-3 d-flex justify-content-center">
            <img src="/img44.png" className="img-fluid w-75 align-self-center" alt="Image1" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section1;
