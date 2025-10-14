import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import "../../css/Publice CSS/shop.css";

const ShopCard = ({ title, videoSrc, poster, link }) => {
  const videoRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Lazy load video only when visible
  useEffect(() => {
    if (!videoRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(videoRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="shop-card" ref={videoRef}>
      <video
        className="shop-card__video"
        autoPlay
        loop
        muted
        preload="none"
        poster={poster}
        src={isVisible ? videoSrc : ""}
      />
      <div className="shop-card__content">
        <h2 className="shop-card__title">{title}</h2>
        <button className="shop-card__btn">
          <Link to={link}>Shop Now</Link>
        </button>
      </div>
    </div>
  );
};

const Shop = () => {
  const cards = [
    {
      title: "Men Collection",
      videoSrc: "https://www.pexels.com/download/video/32156323/",
    poster: "/thub/pexels-rdne-6517321.jpg",
      link: "/men",
    },
    {
      title: "Women Collection",
      videoSrc: "https://www.pexels.com/download/video/3888262/",
         poster: "/thub/pexels-iamikeee-6279442.jpg",
      link: "/women",
    },
    {
      title: "Kids Collection",
      videoSrc: "https://www.pexels.com/download/video/33930227/",
    poster: "/thub/pexels-rdne-6517321.jpg",
      link: "/kids",
    },
  ];

  return (
    <div className="shop-cards">
      {cards.map((card, index) => (
        <ShopCard
          key={index}
          title={card.title}
          videoSrc={card.videoSrc}
          poster={card.poster}
          link={card.link}
        />
      ))}
    </div>
  );
};

export default Shop;
