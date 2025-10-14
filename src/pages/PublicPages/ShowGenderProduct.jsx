import React, { useState, useEffect } from "react";
import { useGetHomepageDataQuery } from "../../RTK/service/ProductService";
import { Link, useLocation, useParams } from "react-router-dom";
import Filter from "../component/Filter";
import {  } from "../../css/Publice CSS/ShowgenderProduct.css";

const ShowGenderProduct = () => {
  const { data: products, isLoading } = useGetHomepageDataQuery();
  const location = useLocation(); // Get current path
  const [prod, setProd] = useState([]);

  const { gender } = useParams();

  const validGenders = ["men", "women", "kids"];

  if (!validGenders.includes(gender)) {
    return <h2>404 - Page Not Found</h2>; // Show error for invalid gender
  }


    const pathName = location.pathname
    .split("/")
    .filter(Boolean) // remove empty strings
    .map(str => str.charAt(0).toUpperCase() + str.slice(1))
    .join(" > ");

  // Update prod based on gender path
  useEffect(() => {
    if (!products) return;

    switch (location.pathname) {
      case "/men":
        setProd(products.Men || []);
        break;
      case "/women":
        setProd(products.Women || []);
        break;
      case "/kids":
        setProd(products.Kids || []);
        break;
      default:
        setProd([]);
    }
  }, [products, location.pathname]);

  if (isLoading) return <p>Loading...</p>;
  if (!products) return <p>No products found</p>;

  return (
    <div className="gender-product-page">

   

  <span className="navigation">
      <Link to="/home">Home &gt; </Link>
      <span>{pathName}&gt;</span>
    </span>
      {/* Filter Section */}
      <div className="product-filters">
        <Filter products={prod}/>
     
    </div>
    
    </div>
  );
};

export default ShowGenderProduct;
