import React, { useEffect, useState } from "react";
import "../../css/Publice CSS/SplashScreen.css";



const SplashScreen = () => {
  const [fixed, setFixed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFixed(true), 1800); // animate before unmount
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="splash-container">
      <img
        src="/imagesss/logo.png"
        alt="Loading..."
        className={`splash-logo ${fixed ? "logo-fixed" : ""}`}
      />
    </div>
  );
};

export default SplashScreen;

