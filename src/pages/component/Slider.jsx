import React, { useEffect, useRef, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import "../../css/ComponentCSS/slider.css";

const Slider = () => {
  const location = useLocation();
  const params = useParams();
  const videoRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Videos with real poster thumbnails
  const videos = {
    men: {
      src: "https://www.pexels.com/download/video/9950690/",
      poster: "/thub/pexels-rdne-6517321.jpg",
      
    },
    women: {
      src: "https://www.pexels.com/download/video/3048876/",
      poster: "/thub/pexels-iamikeee-6279442.jpg",
      
    },
    kids: {
      src: "https://www.pexels.com/download/video/8187799/",
      poster: "/thub/pexels-moh-adbelghaffar-783941.jpg",

    },
    cart: {
      src: "https://www.pexels.com/download/video/4872896/",
      poster: "/thub/pexels-moh-adbelghaffar-783941.jpg",


    },
  };

  // Pick current video
  let currentVideo = null;
  if (params.gender && videos[params.gender]) {
    currentVideo = videos[params.gender];
  } else if (location.pathname === "/cart") {
    currentVideo = videos.cart;
  }

  // Lazy load with IntersectionObserver
  useEffect(() => {
    if (!videoRef.current) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(videoRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="slider-banner">
      {currentVideo ? (
        <video
          ref={videoRef}
          className="slider-video"
          autoPlay
          muted
          loop
          playsInline
          preload="none" // prevent background download
          poster={currentVideo.poster} // 👈 real working thumbnail
          src={isVisible ? currentVideo.src : ""}
        />
      ) : (
        <p>No video available for this page</p>
      )}
    </div>
  );
};

export default Slider;
