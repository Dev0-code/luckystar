// import {
//   FaCcApplePay,
//   FaCcMastercard,
//   FaCcPaypal,
//   FaCcVisa,
// } from "react-icons/fa";
import { Container, Row, Col } from "react-bootstrap";
import "./style.scss";
import { FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

// import { FaInstagram } from "react-icons/fa";
import {
  SlSocialFacebook,
  SlSocialInstagram,
  SlSocialTwitter,
} from "react-icons/sl";
import {
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaCcApplePay,
} from "react-icons/fa";
import { Color } from "three";

function Footer() {
  return (
    <footer className="main-div">
      <div>
        <Container>
          <Row>
            <Col md={3}>
              <div className="contact-us">
                <div className="sub-div-contact mt-0 ">
                  <div className="major-texts">CONTACT US</div>
                  
                  <h4>Phone</h4>
                  <p>+971 54 581 6161</p>  
                 
                  <h4>Email</h4>
                  <p>sales@luckystargold.com</p>
                  
                  <h4>Address:</h4>
                  <p>LSG Digital Gold, Dalmook 3 Building Shop No5,
                   Dubai, UAE</p>
                </div>
              </div>
            </Col>
            <Col  md={3}>
              <div className="usefull-links">
                <div className="sub-usefull">
                  <div className="major-texts">USEFUL LINKS</div>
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
                  <h5 onClick={() =>
                      window.open(
                        "https://store.luckystargold.com/Contactus",
                        "_blank"
                      )
                    }
                  >Contact Us</h5>
                  <h5
                    onClick={() =>
                      window.open("https://store.luckystargold.com/", "_blank")
                    }
                  >
                    Store
                  </h5>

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
            <Col md={3}>

              <div className="social-media-div">
                {/* <div className="major-texts"></div> */}
                <div className="major-texts" > Payment Methrd </div>
<br />
                <div className="Payment-cards">
                  <FaCcVisa size={40} color="" />
                  <FaCcMastercard size={40} color="" />
                  <FaCcPaypal size={40} color=" " />
                  <FaCcApplePay size={40} color=" " />
                </div>
                {/* #b48c15 */}
              </div>
            </Col>
            <Col  md={3}>
              <div className="social-media-div">
                <div className="sub-social">
                  <div className="major-texts"> WE ARE social </div>
                  <br />
                  <div className="social-icon-div-main">
                    <div className="social-icons-div">
                      <SlSocialInstagram size={30} 
                        onClick={() =>
                          window.open(
                            "https://www.instagram.com/luckystargoldgcc/?hl=en",
                            "_blank"
                          )
                        }/>
                    </div>
                    <div className="social-icons-div">
                      <SlSocialFacebook size={30} 
                        onClick={() =>
                          window.open(
                            "https://www.facebook.com/luckystargoldllc",
                            "_blank"
                          )
                        }
                      />
                    </div>
                    <div className="social-icons-div">
                      <FaWhatsapp size={30} 
                        onClick={() =>
                          window.open(
                            "https://wa.me/+971565084747",
                            "_blank"
                          )
                        }
                      />
                    </div>
                    <div className="social-icons-div">
                      <FaXTwitter  size={30} 
                        onClick={() =>
                          window.open(
                            "https://twitter.com/Luckystargold",
                            "_blank"
                          )
                        }/>
                    </div>
                  </div>
                  <br /><br /><br />
                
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
            <div>Powerd By:Semikolen</div>
            <div>© 2024 Luckystargold. All rights reserved </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
