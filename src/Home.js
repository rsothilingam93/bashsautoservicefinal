// Home.js
import React, { useEffect } from "react";
import ContactSection from "./ContactSection";
import HeroBanner from "./HeroBanner";
import { serviceList } from "./ServicesPage";
import "./App.css";
import { Link, useLocation } from "react-router-dom";

const red = "#d62828";

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    const handleSmoothScroll = (e) => {
      const anchor = e.target.closest("a[href^='#']");
      if (anchor) {
        const targetId = anchor.getAttribute("href").substring(1);
        const target = document.getElementById(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    };

    document.addEventListener("click", handleSmoothScroll);

    // Scroll to contact if URL has ?scrollTo=contact
    const params = new URLSearchParams(location.search);
    if (params.get("scrollTo") === "contact") {
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        // Small timeout to ensure DOM is ready
        setTimeout(() => {
          contactSection.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }

    return () => document.removeEventListener("click", handleSmoothScroll);
  }, [location.search]);

  return (
    // Navbar is rendered once by App.js, so it is not repeated here.
    <div id="home" style={styles.page}>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroText}>
          <p style={styles.eyebrow}>Cambridge, ON</p>
          <h1 style={styles.heroTitle}>Honest repairs.<br />Dependable cars.</h1>
          <p style={styles.heroLead}>
            Servicing and pre-owned vehicles from a team that takes the time to answer your questions in person.
          </p>
          <div style={styles.buttonRow}>
            <Link to="/appointment" style={styles.primaryButton}>Schedule a servicing appointment</Link>
            <Link to="/inventory" style={styles.secondaryButton}>Browse vehicles</Link>
          </div>
        </div>
        <aside style={styles.infoCard}>
          <h3 style={styles.infoTitle}>Visit the shop</h3>
          <InfoRow label="Hours">
            Mon to Fri, 8am to 5pm<br />Saturday and Sunday closed
          </InfoRow>
          <InfoRow label="Address">317 Elgin St N, Cambridge</InfoRow>
          <InfoRow label="Phone">
            <a href="tel:+15196229280" style={{ color: "inherit", textDecoration: "none" }}>(519) 622-9280</a>
          </InfoRow>
        </aside>
      </section>

      {/* Trust strip */}
      <section style={styles.trust}>
        <Stat number="150+" label="pre-owned vehicles" />
        <Stat number="On site" label="technicians answer your questions" />
        <Stat number="Mon to Fri" label="8am to 5pm" />
      </section>

      {/* Services */}
      <section id="services" style={styles.section}>
        <div style={styles.sectionHeader}>
          <p style={styles.eyebrow}>Services</p>
          <h2 style={styles.sectionTitle}>Servicing you can count on</h2>
        </div>
        <div style={styles.servicesGrid}>
          {serviceList.map((service) => (
            <div key={service.title} style={styles.card}>
              <h3 style={styles.cardTitle}>{service.title}</h3>
              <p style={styles.cardText}>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Inventory: photo carousel (HeroBanner) and text */}
      <section id="inventory" style={styles.inventory}>
        <HeroBanner />
        <div style={styles.inventoryText}>
          <p style={styles.eyebrow}>Pre-owned</p>
          <h2 style={styles.sectionTitle}>Find your next vehicle</h2>
          <p style={styles.bodyText}>
            Browse our current pre-owned vehicles, with photos and details for each one.
          </p>
          <div style={styles.buttonRow}>
            <Link to="/inventory" style={styles.primaryButton}>View inventory</Link>
            <a href="tel:+15196229280" style={styles.secondaryButton}>Book a test drive</a>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" style={styles.section}>
        <div style={styles.sectionHeader}>
          <p style={styles.eyebrow}>Reviews</p>
          <h2 style={styles.sectionTitle}>What customers say</h2>
        </div>
        <div style={styles.reviewGrid}>
          <TestimonialCard
            text="I have taken all my vehicles to Bash's auto for many years..."
            author="Mark TenEycke"
          />
          <TestimonialCard
            text="Bash's Auto has always been quick to schedule appointments..."
            author="Josh Learn"
          />
          <TestimonialCard
            text="Bash is the most kind, respectful honest man you will ever deal with..."
            author="Sandy Pereira"
          />
        </div>
      </section>

      {/* Visit: ContactSection holds the map and contact details */}
      <ContactSection />

      <footer style={styles.footer}>
        <span>Bash's Auto Service, Cambridge, ON</span>
        <span>Mon to Fri, 8am to 5pm</span>
      </footer>
    </div>
  );
};

const InfoRow = ({ label, children }) => (
  <div style={styles.infoRow}>
    <span style={styles.infoLabel}>{label}</span>
    <span style={styles.infoValue}>{children}</span>
  </div>
);

const Stat = ({ number, label }) => (
  <div style={{ textAlign: "center" }}>
    <div style={styles.statNumber}>{number}</div>
    <div style={styles.statLabel}>{label}</div>
  </div>
);

const TestimonialCard = ({ text, author }) => (
  <figure style={styles.reviewCard}>
    <blockquote style={styles.reviewText}>{`"${text}"`}</blockquote>
    <figcaption style={styles.reviewAuthor}>{author}</figcaption>
  </figure>
);

// Styles
const styles = {
  page: {
    fontFamily: "Inter, system-ui, sans-serif",
    background: "#0d0d0f",
    color: "#f4f4f5",
    minHeight: "100vh",
  },
  eyebrow: {
    margin: 0,
    color: red,
    fontWeight: 600,
    fontSize: "14px",
    letterSpacing: "0.16em",
    textTransform: "uppercase",
  },
  sectionTitle: {
    margin: 0,
    fontFamily: "'Barlow Condensed', sans-serif",
    fontWeight: 700,
    fontSize: "clamp(34px, 7vw, 52px)",
    lineHeight: 1.05,
    textTransform: "uppercase",
  },
  bodyText: {
    margin: 0,
    color: "#a1a1aa",
    fontSize: "17px",
    lineHeight: 1.6,
  },
  buttonRow: {
    display: "flex",
    gap: "14px",
    flexWrap: "wrap",
    marginTop: "8px",
  },
  primaryButton: {
    background: red,
    color: "#fff",
    padding: "16px 26px",
    borderRadius: "6px",
    fontWeight: 600,
    fontSize: "16px",
    textDecoration: "none",
  },
  secondaryButton: {
    border: "1px solid #3f3f46",
    color: "#f4f4f5",
    padding: "16px 26px",
    borderRadius: "6px",
    fontWeight: 600,
    fontSize: "16px",
    textDecoration: "none",
  },
  hero: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "48px",
    padding: "130px clamp(20px, 5vw, 64px) 96px",
    borderBottom: "1px solid #26262b",
    boxSizing: "border-box",
  },
  heroText: {
    maxWidth: "620px",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  heroTitle: {
    margin: 0,
    fontFamily: "'Barlow Condensed', sans-serif",
    fontWeight: 800,
    fontSize: "clamp(44px, 12vw, 84px)",
    lineHeight: 0.95,
    textTransform: "uppercase",
  },
  heroLead: {
    margin: 0,
    fontSize: "19px",
    lineHeight: 1.6,
    color: "#a1a1aa",
  },
  infoCard: {
    width: "340px",
    maxWidth: "100%",
    boxSizing: "border-box",
    background: "#18181b",
    border: "1px solid #26262b",
    borderTop: `3px solid ${red}`,
    borderRadius: "8px",
    padding: "28px",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  infoTitle: {
    margin: 0,
    fontFamily: "'Barlow Condensed', sans-serif",
    fontWeight: 700,
    fontSize: "22px",
    textTransform: "uppercase",
  },
  infoRow: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  infoLabel: {
    fontSize: "13px",
    color: "#a1a1aa",
  },
  infoValue: {
    fontSize: "16px",
    fontWeight: 600,
    lineHeight: 1.5,
  },
  trust: {
    display: "flex",
    justifyContent: "space-around",
    flexWrap: "wrap",
    gap: "24px",
    padding: "36px clamp(20px, 5vw, 64px)",
    background: "#131316",
    borderBottom: "1px solid #26262b",
    boxSizing: "border-box",
  },
  statNumber: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontWeight: 700,
    fontSize: "44px",
  },
  statLabel: {
    color: "#a1a1aa",
    fontSize: "14px",
  },
  section: {
    padding: "88px clamp(20px, 5vw, 64px)",
    display: "flex",
    flexDirection: "column",
    gap: "40px",
    boxSizing: "border-box",
  },
  sectionHeader: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  servicesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "#18181b",
    border: "1px solid #26262b",
    borderRadius: "8px",
    padding: "28px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  cardTitle: {
    margin: 0,
    fontFamily: "'Barlow Condensed', sans-serif",
    fontWeight: 600,
    fontSize: "26px",
    textTransform: "uppercase",
  },
  cardText: {
    margin: 0,
    color: "#a1a1aa",
    fontSize: "15px",
    lineHeight: 1.55,
  },
  inventory: {
    padding: "88px clamp(20px, 5vw, 64px)",
    background: "#131316",
    borderTop: "1px solid #26262b",
    borderBottom: "1px solid #26262b",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "48px",
    boxSizing: "border-box",
  },
  inventoryText: {
    maxWidth: "460px",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  reviewGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "20px",
  },
  reviewCard: {
    margin: 0,
    background: "#18181b",
    border: "1px solid #26262b",
    borderRadius: "8px",
    padding: "28px",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  reviewText: {
    margin: 0,
    fontSize: "17px",
    lineHeight: 1.6,
    color: "#e4e4e7",
  },
  reviewAuthor: {
    color: "#a1a1aa",
    fontSize: "14px",
    fontWeight: 600,
  },
  footer: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "12px",
    padding: "28px clamp(20px, 5vw, 64px)",
    borderTop: "1px solid #26262b",
    color: "#71717a",
    fontSize: "13px",
  },
};

export default Home;
