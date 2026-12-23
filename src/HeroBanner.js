import React, { useState, useEffect } from "react";

const HeroBanner = () => {
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    fetch(
      "https://api.github.com/repos/rsothilingam93/bashsautoservice/contents/images"
    )
      .then((res) => res.json())
      .then((files) => {
        const imageFiles = files.filter(
          (file) =>
            file.name.endsWith(".jpg") ||
            file.name.endsWith(".jpeg") ||
            file.name.endsWith(".png")
        );

        const urls = imageFiles.map((file) => file.download_url);
        setImages(urls);
      })
      .catch((err) => {
        console.error("Failed to fetch images", err);
      });
  }, []);

  if (images.length === 0) {
    return (
      <div style={styles.wrapper}>
        <div style={styles.frame}>
          <p style={styles.loading}>Loading vehicles...</p>
        </div>
      </div>
    );
  }

  const total = images.length;

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const currentImage = images[currentIndex];

  return (
    <div style={styles.wrapper}>
      <div style={styles.frame}>
        <img
          src={currentImage}
          alt={`Vehicle ${currentIndex + 1}`}
          style={styles.image}
        />
        <button onClick={prevImage} style={{ ...styles.arrow, left: "12px" }} aria-label="Previous vehicle">
          ◀
        </button>
        <button onClick={nextImage} style={{ ...styles.arrow, right: "12px" }} aria-label="Next vehicle">
          ▶
        </button>
      </div>
      <p style={styles.caption}>{total} vehicles available</p>
    </div>
  );
};

const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    width: "560px",
    maxWidth: "100%",
    boxSizing: "border-box",
  },
  frame: {
    position: "relative",
    width: "100%",
    height: "360px",
    boxSizing: "border-box",
    borderRadius: "8px",
    overflow: "hidden",
    background: "#1f1f23",
    border: "1px solid #26262b",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  loading: {
    color: "#a1a1aa",
    fontSize: "14px",
  },
  arrow: {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    background: "rgba(0, 0, 0, 0.6)",
    color: "#ffffff",
    border: "none",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    cursor: "pointer",
    fontSize: "16px",
    padding: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  caption: {
    margin: 0,
    color: "#a1a1aa",
    fontSize: "14px",
    textAlign: "center",
  },
};

export default HeroBanner;
