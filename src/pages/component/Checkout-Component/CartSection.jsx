import React from "react";

const CartSection = ({ product, totalPrice, onNext, onUpdate, onDelete }) => {
  return (
    <div className="cart-section">
      <div className="cart-list">
        {product?.map((item) => (
          <div key={item.productId} className="cart-item">
            <img
              src={`http://localhost:5000/images/${item.productImg[0]}`}
              alt={item.productTitle}
            />
            <div className="cart-info">
              <h3>{item.productTitle}</h3>
              <p>Price: ${item.productPrice}</p>
            </div>

            <div className="cart-actions">
              <button onClick={() => onUpdate(item._id, item.quantity - 1)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => onUpdate(item._id, item.quantity + 1)}>+</button>

              <i
                className="fa-solid fa-trash delete-icon"
                onClick={() => onDelete(item)}
              ></i>
            </div>
          </div>
        ))}
      </div>

      {/* ✅ Order Summary */}
      <div className="order-summary">
        <h3>Order Summary</h3>
        <div className="summary-line">
          <span>Subtotal</span> 
          <span>${totalPrice}</span>
        </div>
        <div className="summary-total">
          <span>Total</span>
          <span>${totalPrice}</span>
        </div>
        <button className="checkout-btn" onClick={onNext}>
          Continue to Shipping
        </button>
      </div>
    </div>
  );
};

export default CartSection;
