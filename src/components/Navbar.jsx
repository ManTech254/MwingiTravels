
import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  
  const goHome = () => {
    closeMenu();

    if (window.location.pathname === "/") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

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

          <a href="/#services" onClick={closeMenu}>
            Our Services
          </a>

          <a href="/#fares" onClick={closeMenu}>
            Fare Estimates
          </a>

          <a href="/#about" onClick={closeMenu}>
            About Us
          </a>

          <a href="/#contact" onClick={closeMenu}>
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
