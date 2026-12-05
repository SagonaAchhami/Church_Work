
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
} from "lucide-react";

const navigation = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Programs", path: "/programs" },
  { label: "Student Life", path: "/student-life" },
  { label: "Contact", path: "/contact" },
];

const facebookUrl = "https://www.facebook.com/kp.paul.70102";

const mapUrl =
  "https://www.google.com/maps/place/Kripa+church/@27.6969137,85.3668325,18.02z/data=!4m6!3m5!1s0x39eb1b0001eba437:0x8cfe01a49616f896!8m2!3d27.6967404!4d85.3678793!16s%2Fg%2F11z8p1g344";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      {/* Top contact and social media bar */}
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-contact">
            <a href="tel:+9779841635885">
              <Phone size={16} />
              <span>+977 9841635885</span>
            </a>

            <a href="mailto:newkp.paul@gmail.com">
              <Mail size={16} />
              <span>newkp.paul@gmail.com</span>
            </a>

            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin size={16} />
              <span>Find Us</span>
            </a>
          </div>

          <div className="topbar-socials">
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <Facebook size={19} />
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Instagram size={19} />
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container navbar-container">
        <Link to="/" className="brand" onClick={closeMenu}>
          <div className="brand-logo">
            {/* Replace this placeholder with your college logo later */}
            <span>LOGO</span>
          </div>

          <div className="brand-text">
            {/* Change this to your actual college name later */}
            <strong>YOUR COLLEGE NAME</strong>
            <small>Learning • Growing • Serving</small>
          </div>
        </Link>

        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <nav className={`main-navigation ${menuOpen ? "open" : ""}`}>
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {item.label}
            </NavLink>
          ))}

          <Link
            to="/contact"
            className="btn btn-primary navbar-apply"
            onClick={closeMenu}
          >
            Apply Now <ChevronDown size={15} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
