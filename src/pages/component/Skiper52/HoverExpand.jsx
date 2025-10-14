"use client";

import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";
import "./Skiper52.css"; // CSS with 35vw height

const HoverExpand = ({ images }) => {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ duration: 0.3, delay: 0.5 }}
      className="hover-expand-container"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="hover-expand-inner"
      >
        <div className="hover-expand-row">
        {images?.length > 0 ? (
  images.map((image, index) => (
    <motion.div
      key={index}
      className={`hover-expand-card ${
        activeImage === index ? "active" : ""
      }`}
      initial={{ width: "10vw", height: "35vw" }}
      animate={{
        width: activeImage === index ? "30vw" : "10vw",
        height: "35vw",
      }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      onClick={() => setActiveImage(index)}
      onHoverStart={() => setActiveImage(index)}
    >
      <AnimatePresence>
        {activeImage === index && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="hover-expand-overlay"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeImage === index && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="hover-expand-caption"
          >
            <p>{index}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <img
        src={`http://localhost:5000/images/${image}`}
        className="hover-expand-img"
        alt={image}
        onError={(e) => (e.target.src = "/imagesss/not-img.jpg")}
      />
    </motion.div>
  ))
) : (
  // 👇 Fallback block when no images are available
  <div className="hover-expand-card empty">
    <img
      src="/imagesss/not-img.jpg"
      alt="No image available"
      className="hover-expand-img"
    />
  </div>
)}

        </div>
      </motion.div>
    </motion.div>
  );
};

export default HoverExpand;
