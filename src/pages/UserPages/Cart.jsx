import React, { useEffect, useState } from "react";

import { useRazorpay } from "react-razorpay";
import "../../css/ComponentCSS/Cart.css";
import Header from "../component/Header";
import CartSection from "../component/Checkout-Component/CartSection";
import ShippingSection from "../component/Checkout-Component/ShippingSection";
import PaymentSection from "../component/Checkout-Component/PaymentSection";
import Footer from "../component/Footer";
import CartSteps from "../component/Checkout-Component/CartStep";
import { useAllOrderMutation } from "../../RTK/service/PaymentService";

const CartItem = () => {
  const { Razorpay } = useRazorpay();
  const [product, setProduct] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState({
    FlatNo: "",
    AddressNo: "",
    city: "",
    state: "",
    pinCode: "",
  });

  
  
  
  // ✅ Fetch cart
  const cartItem = async () => {
    try {
      const res = await fetch("http://localhost:5000/cart/all", {
        credentials: "include",
      });
      const data = await res.json();
      setProduct(data.message.Cartdata);
      setTotalPrice(data.message.totalPrice);
    } catch (error) {
      console.log(error.message);
    }
  };

  // ✅ Delete
  const handleDeleteCartItem = async (item) => {
    await fetch("http://localhost:5000/cart/Deletecartitem/" + item.productId, {
      credentials: "include",
    });
    cartItem();
  };
  
  // ✅ Update qty
  const handleUpdateNumber = async (id, num) => {
    await fetch(`http://localhost:5000/cart/updateQuntity/${id}/${num}`, {
      credentials: "include",
    });
    cartItem();
  };
  


  useEffect(() => {
    cartItem();
  }, []);

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h2>Your Shopping Cart</h2>
        <CartSteps step={step} />
      </div>

      <div className="cart-container">
        {step === 1 && (
          <CartSection
            product={product}
            totalPrice={totalPrice}
            onNext={() => setStep(2)}
            onUpdate={handleUpdateNumber}
            onDelete={handleDeleteCartItem}
          />
        )}
        {step === 2 && (
          <ShippingSection
            address={address}
            setAddress={setAddress}
            onNext={() => setStep(3)}
          />
        )}
        {step === 3 && (
          <PaymentSection
            totalPrice={totalPrice}
          />
        )}
      </div>
    </div>
  );
};

export default CartItem;
