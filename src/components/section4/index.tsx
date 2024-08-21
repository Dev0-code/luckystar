import React from "react";
import "./style.scss";

function Section4() {
  return (
    <section className="section-4">
      <div className="container">
        <h4 className="text-center fw-bold">Purchase Our Collection</h4>
        <div className="row mt-3 mt-lg-5">
          <div className="col-lg-3 d-flex flex-column align-items-center  gap-3 gap-lg-5 text-center px-lg-4 py-3 pb-lg-4">
            {" "}
            <img src="/card-img1.png" className="w-75" alt="Bracelet" />
            <span>
              Halo No.1 – a full <br />
              set ring.
            </span>
            <span>
              40 beautiful, colourless, triple excellent cut diamonds set in a
              slim band of solid gold.
            </span>
            <span className="price">$334.55</span>
          </div>
          <div className="col-lg-3 d-flex flex-column align-items-center  gap-3 gap-lg-5 text-center px-lg-4 py-3 pb-lg-4">
            {" "}
            <img src="/card-img2.png" className="w-75" alt="Bracelet" />
            <span>
              Halo No.1 – a full <br />
              set ring.
            </span>
            <span>
              40 beautiful, colourless, triple excellent cut diamonds set in a
              slim band of solid gold.
            </span>
            <span className="price">$334.55</span>
          </div>
          <div className="col-lg-3 d-flex flex-column align-items-center  gap-3 gap-lg-5 text-center px-lg-4 py-3 pb-lg-4">
            {" "}
            <img src="/card-img3.png" className="w-75" alt="Bracelet" />
            <span>
              Halo No.1 – a full <br />
              set ring.
            </span>
            <span>
              40 beautiful, colourless, triple excellent cut diamonds set in a
              slim band of solid gold.
            </span>
            <span className="price">$334.55</span>
          </div>
          <div className="col-lg-3 d-flex flex-column align-items-center  gap-3 gap-lg-5 text-center px-lg-4 py-3 pb-lg-4">
            {" "}
            <img src="/card-img4.png" className="w-75" alt="Bracelet" />
            <span>
              Halo No.1 – a full <br />
              set ring.
            </span>
            <span>
              40 beautiful, colourless, triple excellent cut diamonds set in a
              slim band of solid gold.
            </span>
            <span className="price">$334.55</span>
          </div>
        </div>
        <div className="d-flex justify-content-center mt-lg-5">
          <button className="home-btn p-2 px-4 rounded-pill align-self-start">
            Visit Store
          </button>
        </div>
      </div>
    </section>
  );
}

export default Section4;
