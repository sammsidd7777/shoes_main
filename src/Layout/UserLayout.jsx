import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../pages/component/Header";
import Slider from "../pages/component/Slider";
import Footer from "../pages/component/Footer";


const UserLayout = () => {
  const location = useLocation();

  // Hide slider on cart and productDetail routes
  const hideSlider =
    location.pathname.includes("/cart") ||
    location.pathname.includes("/productDetail");

  return (
    <>
      <Header />
      {!hideSlider && <Slider />}
      <Outlet />
      <Footer />
    </>
  );
};

export default UserLayout;