import React from "react";

const ContactSection = () => {
  return (
    <section id="contact" style={styles.container}>
      <div style={styles.info}>
        <p style={styles.eyebrow}>Visit</p>
        <h2 style={styles.heading}>Come see us</h2>
        <div style={styles.details}>
          <div>
            <span style={styles.label}>Address</span>
            317 Elgin St N, Cambridge, ON N1R 7H9
          </div>
          <div>
            <span style={styles.label}>Phone</span>
            <a href="tel:+15196229280" style={{ color: "inherit", fontWeight: 600, textDecoration: "none" }}>
              (519) 622-9280
            </a>
          </div>
          <div>
            <span style={styles.label}>Email</span>
            bashsauto@gmail.com
          </div>
          <div>
            <span style={styles.label}>Hours</span>
            Mon to Fri, 8am to 5pm. Saturday and Sunday closed.
          </div>
        </div>
        <a
          href="https://www.google.com/maps/dir/?api=1&destination=317+Elgin+St+N,+Cambridge,+ON+N1R+7H9"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.button}
        >
          Get Directions
        </a>
      </div>
      <div style={styles.mapContainer}>
        <iframe
          title="Google Maps - Bash's Auto Service Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2886.535660871392!2d-80.3142141!3d43.3880934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b4c7e8c62cb7b%3A0x3d64d2b2d30f3173!2s317+Elgin+St+N%2C+Cambridge%2C+ON+N1R+7H9!5e0!3m2!1sen!2sca!4v1647481167155!5m2!1sen!2sca"
          width="100%"
          height="380"
          style={{ border: 0, borderRadius: "8px", display: "block" }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </section>
  );
};

const styles = {
  container: {
    padding: "88px clamp(20px, 5vw, 64px)",
    background: "#131316",
    borderTop: "1px solid #26262b",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    flexWrap: "wrap",
    gap: "48px",
    boxSizing: "border-box",
    fontFamily: "Inter, system-ui, sans-serif",
    color: "#f4f4f5",
  },
  info: {
    maxWidth: "440px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  eyebrow: {
    margin: 0,
    color: "#d62828",
    fontWeight: 600,
    fontSize: "14px",
    letterSpacing: "0.16em",
    textTransform: "uppercase",
  },
  heading: {
    margin: 0,
    fontFamily: "'Barlow Condensed', sans-serif",
    fontWeight: 700,
    fontSize: "clamp(34px, 7vw, 52px)",
    lineHeight: 1.05,
    textTransform: "uppercase",
  },
  details: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    fontSize: "17px",
    lineHeight: 1.5,
  },
  label: {
    display: "block",
    color: "#a1a1aa",
    fontSize: "14px",
  },
  button: {
    alignSelf: "flex-start",
    background: "#d62828",
    color: "#fff",
    padding: "14px 24px",
    borderRadius: "6px",
    fontWeight: 600,
    fontSize: "15px",
    textDecoration: "none",
  },
  mapContainer: {
    width: "560px",
    maxWidth: "100%",
    boxSizing: "border-box",
  },
};

export default ContactSection;
