import React from "react";
import img1 from "./assets/images/box.png";

function Main() {
  return (
    <main>
      <section>
        <h2 className="text-center">Exclusive Collections</h2>
        <p className="text-center">
          Unlock the beauty of timeless elegance with our exquisite collection
          of gold.
        </p>
        <div className="d-flex justify-content-center">
          <button className="btn border  common-txt-font">Visit Store</button>
        </div>
      </section>
      <section>
        <img src={img1} alt="" className="w-100" />
      </section>
      <section>
        <div className="row mx-0">
          <div className="col-lg-6" style={{ backgroundImage: img1 }}>
            <h2>dkdkdk</h2>
            {/* <img src={img1} alt="" className="w-100" /> */}
          </div>
          <div className="col-lg-6">
            <img src={img1} alt="" className="w-100" />
          </div>
        </div>
      </section>
    </main>
  );
}

export default Main;
