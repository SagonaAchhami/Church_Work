
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  ArrowRight,
} from "lucide-react";

const facebookUrl = "https://www.facebook.com/kp.paul.70102";

const mapUrl =
  "https://www.google.com/maps/place/Kripa+church/@27.6969137,85.3668325,18.02z/data=!4m6!3m5!1s0x39eb1b0001eba437:0x8cfe01a49616f896!8m2!3d27.6967404!4d85.3678793!16s%2Fg%2F11z8p1g344";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-about">
          <div className="footer-brand">
            <div className="footer-logo">LOGO</div>
            <div>
              {/* CHANGE THIS TO YOUR COLLEGE NAME LATER */}
              <h3>YOUR COLLEGE NAME</h3>
              <span>Learning • Growing • Serving</span>
            </div>
          </div>

          <p>
            Welcome to our college. We are committed to providing quality
            education, developing character, and preparing students to serve
            their communities.
          </p>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/programs">Our Programs</Link>
          <Link to="/student-life">Student Life</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-column">
          <h3>Get In Touch</h3>

          <a href="tel:+9779841635885">
            <Phone size={17} />
            +977 9841635885
          </a>

          <a href="mailto:newkp.paul@gmail.com">
            <Mail size={17} />
            newkp.paul@gmail.com
          </a>

          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin size={17} />
            Kripa Church, Campus Location
          </a>
        </div>

        <div className="footer-column footer-social">
          <h3>Find Us</h3>
          <p>Visit our campus or find our location on Google Maps.</p>

          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-map-link"
          >
            Find Us on Google Maps <ArrowRight size={16} />
          </a>

          <h3 className="follow-heading">Follow Us</h3>

          <div className="social-links">
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <Facebook />
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Instagram />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            © {new Date().getFullYear()} YOUR COLLEGE NAME. All rights reserved.
          </p>
          <p>Designed with care for education.</p>
        </div>
      </div>
    </footer>
  );
}
