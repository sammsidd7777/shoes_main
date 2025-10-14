import React from "react";

const CartSteps = ({ step }) => {
  const steps = ["Shopping Cart", "Shipping Details", "Order Complete"];

  return (
    <div className="cart-steps">
      {steps.map((label, index) => (
        <div
          key={index}
          className={`step ${step === index + 1 ? "active" : ""}`}
        >
          {label}
        </div>
      ))}
    </div>
  );
};

export default CartSteps;
