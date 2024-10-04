// import {
//   FaCcApplePay,
//   FaCcMastercard,
//   FaCcPaypal,
//   FaCcVisa,
// } from "react-icons/fa";
import { Container, Row, Col } from "react-bootstrap";
import "./style.scss";
// import { FaInstagram } from "react-icons/fa";
import {
  SlSocialFacebook,
  SlSocialLinkedin,
  SlSocialInstagram,
  SlSocialTwitter,
} from "react-icons/sl";
import { Color } from "three";

function Footer() {
  return (
    <footer className="main-div">
      <div>
        <Container>
          <Row>
            <Col xs={12} md={3}>
              <div className="contact-us">
                <div className="sub-div-contact">
                  <h3>contact us</h3>
                  <br />
                  <h4>Phone</h4>
                  <h5>+(91)9054 625 822</h5>
                  <br />
                  <h4>Email</h4>
                  <h5>info@valavilg.com</h5>
                  <br />
                  <h4>Address</h4>
                  <h5>valavil,valave,kerala</h5>
                </div>
              </div>
            </Col>
            <Col xs={12} md={5}>
              <div className="usefull-links">
                <div className="sub-usefull">
                  <h3>use full links</h3>
                  <br />
                  <h5
                    onClick={() =>
                      window.open(
                        "https://store.luckystargold.com/about",
                        "_blank"
                      )
                    }
                  >
                    About
                  </h5>
                  <br />
                  <h5>Contact Us</h5>
                  <br />
                  <h5
                    onClick={() =>
                      window.open("https://store.luckystargold.com/", "_blank")
                    }
                  >
                    Store
                  </h5>
                  <br />

                  <h5
                    onClick={() =>
                      window.open(
                        "https://customize.luckystargold.com/",
                        "_blank"
                      )
                    }
                  >
                    Customization
                  </h5>

                  <br />
                  <h5
                    onClick={() =>
                      window.open(
                        "https://digigold.luckystargold.com/",
                        "_blank"
                      )
                    }
                  >
                    Digital Gold
                  </h5>
                </div>
              </div>
            </Col>
            <Col xs={12} md={4}>
              <div className="social-media-div">
                <div className="sub-social">
                  <h3 className=" w-75 text-end">social media</h3>
                  <br />
                  <div className="social-icon-div-main">
                    <div className="social-icons-div">
                      <SlSocialInstagram size={30} />
                    </div>
                    <div className="social-icons-div">
                      <SlSocialFacebook size={30} />
                    </div>
                    <div className="social-icons-div">
                      <SlSocialLinkedin size={30} />
                    </div>
                    <div className="social-icons-div">
                      <SlSocialTwitter size={30} />
                    </div>
                  </div>
                  <br />
                  <br />
                  <br />
                  <br />
                  <br />
                  <div className="app-log-footer">
                    <img
                      src="/applogo.png"
                      className="img-fluid w-75 align-self-center filter-green hover"
                      alt="Image1"
                    />
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
        <br />
        <div className="poweredby-div">
          <div className="text-powerd">
            <h4>Powerd By:Bairuha Tech</h4>
            <h4>© 2024 Luckystargold. All rights reserved </h4>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
