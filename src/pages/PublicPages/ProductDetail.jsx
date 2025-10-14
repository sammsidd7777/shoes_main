import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { useCreateOrderMutation, useVerifyPaymentMutation } from "../../RTK/service/PaymentService";
import { useAddProductMutation, useGetProductDetailQuery } from "../../RTK/service/ProductService";
import "../../css/Publice CSS/productDetailPage.css";
import Loading from "../Loader/Loading";
import { useAddToCartMutation } from "../../RTK/service/CartService";
import Skiper52 from "../component/Skiper52/Skiper52";

const ProductDetail = () => {
  const params = useParams();
  const [num, setNum] = useState(1);
  const [openDetails, setOpenDetails] = useState({
    productName: false,
    productPrice: false,
    sizes: false,
    colors: false,
    discountPrice: false,
    rating: false,
    productDescription: false,
  });

  // RTK Query hooks
  const { data: getProductDetail ,isLoading:DataLoading } = useGetProductDetailQuery(params.id);
  const [createOrder, { isLoading: orderLoading }] = useCreateOrderMutation();
  const [verifyPayment]=useVerifyPaymentMutation();
  const [addToCart]=useAddToCartMutation();
  
  
  const [detail, setDetail] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);

  // Toggle detail sections
  const toggleDetail = (key) => {
    setOpenDetails((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Fetch data when product detail changes
  useEffect(() => {
    if (getProductDetail) {
      setDetail(getProductDetail.message.datas.product_detail);
      setRelatedProducts(getProductDetail.message.datas.relatedProducts || []);
    }
  }, [getProductDetail]);

  // Buy Now handler

  const handleBuyNow = async () => {

    if (!detail?._id || !num) return;

    try {
      // 1️⃣ Create order on backend
      const orderData = await createOrder({ id: detail._id, num }).unwrap();
      const order = orderData.message;

      console.log("Order created:", order);

      // 2️⃣ Razorpay options
      const options = {
        key: "rzp_test_7B8ARcW1WkCTI4", // Replace with your Razorpay key
        amount: order.amount,
        currency: order.currency,
        name: "Sandy Shoes",
        description: "Product Payment",
        order_id: order.id,
        handler: async (response) => {
          try {
            console.log("Razorpay Response:", response);

            // 3️⃣ Verify payment on backend
            const verifyRes = await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }).unwrap();

            alert(verifyRes.message);
          } catch (verifyError) {
            console.error("Payment verification failed:", verifyError);
            alert("Payment verification failed!");
          }
        },
        prefill: {
          name: "John Doe",
          email: "john@example.com",
          contact: "9999999999",
        },
        theme: { color: "#3399cc" },
      };

      // 4️⃣ Open Razorpay checkout
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("Payment failed:", err);
      alert("Payment failed! Try again.");
    } 
  };


  const handleAddCart = async (product) => {
  try {
    const response = await addToCart(product).unwrap();

    if (!response) throw new Error("No response from server");

    console.log("response:", response);
  } catch (error) {
    console.error("Error adding to cart:", error);
  }
};

  if (DataLoading) return <Loading />;

  return (
    <div className="product-detail-page">

      <div className="product-detail-container">

        <Skiper52  images={detail?.productImg}/>

        {/* Right Info Section */}
        <div className="product-detail-info">
          <div className="product-details">
            <h2 className="section-title">Product details</h2>

            <div className="details-grid">
              <div className="detail-item">
                <button
                  className="detail-toggle"
                  onClick={() => toggleDetail("productName")}
                >
                  Product Name{" "}
                  <span className={`arrow ${openDetails.productName ? "open" : ""}`}>⌄</span>
                </button>
                {openDetails.productName && <p>{detail.productName}</p>}
              </div>

              <div className="detail-item">
                <button
                  className="detail-toggle"
                  onClick={() => toggleDetail("productPrice")}
                >
                  MRP{" "}
                  <span className={`arrow ${openDetails.productPrice ? "open" : ""}`}>⌄</span>
                </button>
                {openDetails.productPrice && <p>{detail.productPrice}</p>}
              </div>

              <div className="detail-item">
                <button
                  className="detail-toggle"
                  onClick={() => toggleDetail("sizes")}
                >
                  Size <span className={`arrow ${openDetails.sizes ? "open" : ""}`}>⌄</span>
                </button>
                {openDetails.sizes && (
                  <p>
                    {detail.sizes.map((size, index) => (
                      <button key={index} className="size-btn">{size.size}</button>
                    ))}
                  </p>
                )}
              </div>

              <div className="detail-item">
                <button
                  className="detail-toggle"
                  onClick={() => toggleDetail("colors")}
                >
                  Colors <span className={`arrow ${openDetails.colors ? "open" : ""}`}>⌄</span>
                </button>
                {openDetails.colors && (
                  <div className="color-options">
                    {detail.colors?.map((col, index) => (
                      <button
                        key={index}
                        className="color-swatch"
                        style={{ backgroundColor: col.name }}
                        title={col.name}
                      >
                        {col.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="detail-item">
                <button
                  className="detail-toggle"
                  onClick={() => toggleDetail("discountPrice")}
                >
                  Discounted Price{" "}
                  <span className={`arrow ${openDetails.discountPrice ? "open" : ""}`}>⌄</span>
                </button>
                {openDetails.discountPrice && <p>{detail.discountPrice}</p>}
              </div>

              <div className="detail-item">
                <button
                  className="detail-toggle"
                  onClick={() => toggleDetail("rating")}
                >
                  Rating <span className={`arrow ${openDetails.rating ? "open" : ""}`}>⌄</span>
                </button>
                {openDetails.rating && <p>{detail.rating}</p>}
              </div>

              <div className="detail-item">
                <button
                  className="detail-toggle"
                  onClick={() => toggleDetail("productDescription")}
                >
                  Description <span className={`arrow ${openDetails.productDescription ? "open" : ""}`}>⌄</span>
                </button>
                {openDetails.productDescription && (
                  <div className="detail-content">
                    <p>{detail.productDescription}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="product-action-buttons">
              <button className="buy-now-btn" onClick={handleBuyNow} disabled={orderLoading}>
                Buy Now
              </button>
              <button className="add-to-cart-btn" onClick={() => handleAddCart(detail?._id)}>
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Carousel */}
      <div className="section-box">
        <h1>You Might Also Like</h1>

        <button
          className="carousel-btn left"
          onClick={() =>
            document.getElementById("relatedCarousel").scrollBy({ left: -320, behavior: "smooth" })
          }
        >
          &#10094;
        </button>

        <button
          className="carousel-btn right"
          onClick={() =>
            document.getElementById("relatedCarousel").scrollBy({ left: 320, behavior: "smooth" })
          }
        >
          &#10095;
        </button>

        <div className="carousel-container">
          <div className="carousel-track" id="relatedCarousel">
            {relatedProducts.map((prod) => (
              <div className="card-section" key={prod._id}>
                <Link to={`/productDetail/${prod._id}`}>
                  <img src={`http://localhost:5000/images/${prod.productImg[0]}`} alt={prod.productName} />
                </Link>
                <div className="price-icon">
                  <h3>{prod.productName}</h3>
                  <span>₹{prod.productPrice}</span>
                  <p>Mens shoes</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};

export default ProductDetail;
