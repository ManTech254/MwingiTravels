import { Phone, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

const PHONE = "0740894482";
const WHATSAPP = "0740894482";

function Footer() {
  return (
    <>
      <footer className="footer" id="footer">
        <div className="container footer-content">

          {/* BRAND */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img
                src="/MT logo.jpeg"
                alt="Mwingi Travels Logo"
              />
            </Link>

            <p>
              Your Journey, Our Priority.
              Reliable transport solutions for every journey.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-links">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <a href="/#services">Our Services</a>
            <a href="/#fares">Fare Estimates</a>
            <a href="/#about">About Us</a>
            <a href="/#contact">Contact Us</a>
          </div>

          {/* CONTACT */}
          <div className="footer-contact">
            <h3>Get In Touch</h3>

            <a href={`tel:${PHONE}`}>
              <Phone size={17} />
              {PHONE}
            </a>

            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} />
              WhatsApp Us
            </a>

            <Link to="/booking" className="footer-book">
              Book Your Ride →
            </Link>
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="footer-bottom">
          <div className="container footer-bottom-content">
            <p>
              © {new Date().getFullYear()} Mwingi Travels.
              All rights reserved.
            </p>

            <a href="#">Back to top ↑</a>
          </div>
        </div>
      </footer>

      {/* FIXED CONTACT BUTTONS */}
      <div className="fixed-call">

        <a href={`tel:${PHONE}`} className="fixed-call-btn">
          <Phone size={19} />
          <span>Call Now</span>
        </a>

        <a
          href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
            "Hello Mwingi Travels, I need a ride."
          )}`}
          target="_blank"
          rel="noreferrer"
          className="fixed-whatsapp-btn"
        >
          <MessageCircle size={19} />
          <span>WhatsApp</span>
        </a>

      </div>
    </>
  );
}

export default Footer;
