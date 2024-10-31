
import { Container, Row, Col } from "react-bootstrap";
import "./style.scss";
import { FaXTwitter } from "react-icons/fa6";
import {
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaCcApplePay,
} from "react-icons/fa";
import { RiFacebookCircleLine } from "react-icons/ri";
import { BiLogoInstagram } from "react-icons/bi";
import { LiaWhatsapp } from "react-icons/lia";


function Footer() {

  const handleLinkClick = (link: string) => {
    window.open(link, "_blank");
  };
  return (
<div className="footer">
<br />
<Container>
  <main className="footer-container">
    <Row>
      <Col md={3}>
        <div className="list-container">
          <div className="list-heading">Contact Us</div>
          <ul>
            <li>
              <div  className="custom-div">
              Phone
              </div>
            </li>
            <li
            className="custom-div"
              onClick={() =>
                (window.location.href = `tel:+971 54 581 6161`)
              }
            >
              +971 54 581 6161
              
            </li>
            <li>
               <div className="custom-div">
               Email
               </div>
            </li>
            <li>
              <div className="custom-div">
              sales@luckystargold.com
              </div>
            </li>
            <li>
              <div  className="custom-div">
              Address:
              </div>
            </li>
            <li>
              <div  className="custom-div">
              LSG Digital Gold, Dalmook 3 Building Shop No5, Dubai, UAE

              </div>
            </li>
           
          </ul>
        </div>
      </Col>
      <Col md={2}>
        <div className="list-container">
          <div className="list-heading">Assistance</div>
          <ul>
            <li>
              <div className="custom-div">
              About
              </div>
            </li>
            <li>
              <div className="custom-div">
              Contact Us
              </div>
            </li>
            <li>
              <div className="custom-div">
              Store
              </div>
            </li>

            <li>
              <div  className="custom-div">
              Customization
              </div>
            </li>
            <li>
              <div  className="custom-div">
              Digital Gold
              </div>
            </li>
            
          </ul>
        </div>
      </Col>
      <Col md={4}>
        <div className="list-container ">
          <div className="list-heading">Payment Method</div>
          <div className="Payment-cards">
            <FaCcVisa size={40} color="#fff" />
            <FaCcMastercard size={40} color="#fff" />
            <FaCcPaypal size={40} color="#fff" />
            <FaCcApplePay size={40} color="#fff" />
          </div>
        </div>
      </Col>
      <Col md={3}>
        <div className="logoContainer">
          <img className="listFooter-logo" src="/applogo.png" alt="App Logo" />
          <div className="social-cards">
            <RiFacebookCircleLine
              onClick={() => 
                window.open(
                  "https://www.facebook.com/luckystargoldllc",
                  "_blank"
                )
              }
              size={25}
              color="#fff"
            />
            <BiLogoInstagram
              onClick={() =>
                handleLinkClick(
                  "https://www.instagram.com/luckystargoldgcc/?hl=en"
                )
              }
              size={25}
              color="#fff"
            />
            <FaXTwitter
              onClick={() =>
                handleLinkClick("https://twitter.com/Luckystargold")
              }
              size={22}
              color="#fff"
            />
            {/* <PiYoutubeLogoLight size={24} color="#000" /> */}
            <LiaWhatsapp
              onClick={() =>
                handleLinkClick("https://wa.me/+971565084747")
              }
              size={24}
              color="#fff"
            />
          </div>
        </div>
      </Col>
    </Row>
  </main>
</Container>
<div className="final-footer">
  <Container>
    <div className="final-footer-inner">
      <span className="copyright-txt">
        COPYRIGHT © 2024 Luckystargold. All rights reserved
      </span>
      <span className="copyright-txt-2">Terms and conditions Privacy policy & Cookies</span>
    </div>
  </Container>
</div>
</div>
  );
}

export default Footer;
