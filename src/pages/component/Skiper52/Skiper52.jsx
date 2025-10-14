"use client";

import React from "react";
import HoverExpand from "./HoverExpand";
import "./Skiper52.css"; // custom css

import "swiper/css";
import "swiper/css/effect-creative";
import "swiper/css/pagination";
import "swiper/css/autoplay";

const Skiper52 = ({images}) => {
 

  return (
    <div className="skiper52-container">
      <HoverExpand images={images} />
    </div>
  );
};

export default Skiper52;
