import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleContactClick = (e) => {
    e.preventDefault();

    if (location.pathname === "/") {
      // On home page, scroll smoothly to contact section
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // Not on home page - navigate to home and scroll after render
      navigate("/?scrollTo=contact");
    }
  };

  const styles = {
    navbar: {
      backgroundColor: "#0d0d0f",
      width: "100%",
      boxSizing: "border-box",
      padding: "18px clamp(20px, 5vw, 64px)",
      position: "fixed",
      top: 0,
      left: 0,
      zIndex: 10,
      borderBottom: "1px solid #26262b",
      fontFamily: "Inter, system-ui, sans-serif",
    },
    navContent: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "16px",
    },
    brand: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      textDecoration: "none",
      color: "#f4f4f5",
    },
    brandText: {
      fontFamily: "'Barlow Condensed', sans-serif",
      fontWeight: 800,
      fontSize: "24px",
      letterSpacing: "0.04em",
      textTransform: "uppercase",
    },
    navLinks: {
      listStyle: "none",
      display: "flex",
      gap: "28px",
      margin: 0,
      padding: 0,
      fontSize: "15px",
      color: "#d4d4d8",
    },
    navItem: {
      fontWeight: 500,
    },
    actions: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
    },
    phone: {
      color: "#f4f4f5",
      textDecoration: "none",
      fontWeight: 600,
      fontSize: "15px",
    },
    bookButton: {
      background: "#d62828",
      color: "#fff",
      padding: "12px 20px",
      borderRadius: "6px",
      fontWeight: 600,
      fontSize: "15px",
      textDecoration: "none",
    },
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.navContent}>
        <Link to="/" style={styles.brand}>
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#d62828" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z" />
          </svg>
          <span style={styles.brandText}>Bash's Auto Service</span>
        </Link>
        <ul style={styles.navLinks}>
          <li style={styles.navItem}><Link to="/ServicesPage" className="nav-link">Services</Link></li>
          <li style={styles.navItem}><Link to="/inventory" className="nav-link">Inventory</Link></li>
          <li style={styles.navItem}>
            <a href="#contact" className="nav-link" onClick={handleContactClick}>
              Visit
            </a>
          </li>
        </ul>
        <div style={styles.actions}>
          <a href="tel:+15196229280" style={styles.phone}>(519) 622-9280</a>
          <Link to="/appointment" style={styles.bookButton}>Book service</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
