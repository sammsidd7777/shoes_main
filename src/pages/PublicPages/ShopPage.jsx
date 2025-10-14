import React, { useState, useEffect } from "react";
import "../../css/Publice CSS/shoppage.css"; // custom CSS file
import { Link } from "react-router-dom";

const ShopPage = () => {
  const slides = [
    {
      src: "https://www.pexels.com/download/video/5310858/",
      title: "Walk Your Way.",
      description: "Premium shoes crafted for comfort, style, and every occasion.",
      buttonText: "Discover Collection",
      poster: "/thub/pexels-rdne-6517321.jpg",

    },
    {
      src: "https://www.pexels.com/download/video/8695148/",
      title: "Step Into Style.",
      description: "Explore sneakers, boots, and casuals for every mood.",
      buttonText: "Shop Now",
           poster: "/thub/pexels-rdne-6517321.jpg",

    },
    {
      src: "https://www.pexels.com/download/video/9944759/",
      title: "Every Step Counts.",
      description: "Shoes that combine comfort, design, and quality effortlessly.",
      buttonText: "Explore Collection",
          poster: "/thub/pexels-rdne-6517321.jpg",

    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 15000); // 15 seconds

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="banner">
      {/* Only load current video */}
      <video
        key={currentSlide}
        className="banner-video"
        autoPlay
        loop
        muted
        preload="auto" // only preload active video
        poster={slides[currentSlide].poster} // fallback image
      >
        <source src={slides[currentSlide].src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="banner-content">
        <h1>{slides[currentSlide].title}</h1>
        <p>{slides[currentSlide].description}</p>
        <button>
          <Link to="/shop">{slides[currentSlide].buttonText}</Link>
        </button>
      </div>
    </div>
  );
};

export default ShopPage;
