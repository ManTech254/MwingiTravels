
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  // Return to homepage top
  const goHome = (e) => {
    e.preventDefault();
    closeMenu();

    if (location.pathname === "/") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } else {
      navigate("/");
    }
  };

  // Navigate to homepage sections
  const goToSection = (sectionId) => {
    closeMenu();

    if (location.pathname !== "/") {
      navigate(`/#${sectionId}`);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // Handle navigation after homepage loads
  useEffect(() => {
    if (location.pathname === "/" && location.hash) {
      const sectionId = location.hash.substring(1);

      requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    }
  }, [location.pathname, location.hash]);

  return (
    <header className="header">
      <div className="container nav-container">

        {/* BRAND LOGO */}
        <Link to="/" className="brand" onClick={goHome}>
          <img
            src="/MT%20logo.jpeg"
            alt="Mwingi Travels"
            className="brand-logo"
          />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        {/* NAVIGATION LINKS */}
        <nav className={menuOpen ? "nav-links active" : "nav-links"}>

          <Link to="/" onClick={goHome}>
            Home
          </Link>

          <a href="/#services" onClick={(e) => {
            e.preventDefault();
            goToSection("services");
          }}>
            Our Services
          </a>

          <a href="/#fares" onClick={(e) => {
            e.preventDefault();
            goToSection("fares");
          }}>
            Fare Estimates
          </a>

          <a href="/#about" onClick={(e) => {
            e.preventDefault();
            goToSection("about");
          }}>
            About Us
          </a>

          <a href="/#contact" onClick={(e) => {
            e.preventDefault();
            goToSection("contact");
          }}>
            Contact
          </a>

          <Link
            to="/booking"
            className="nav-book"
            onClick={closeMenu}
          >
            Book a Ride
            <ArrowRight size={17} />
          </Link>

        </nav>
      </div>
    </header>
  );
}

export default Navbar;
