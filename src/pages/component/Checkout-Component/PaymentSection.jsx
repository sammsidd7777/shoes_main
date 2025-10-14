import React from "react";
import { useAllOrderMutation } from "../../../RTK/service/PaymentService";

const PaymentSection = ({ totalPrice }) => {

    const [allOrder]= useAllOrderMutation();
    // ✅ Payment
    const handlePayment = async () => {
      try {
        const response = await  allOrder().unwrap();
        let order = await response;
        order = order.message;
  
        const options = {
          key: import.meta.env.VITE_RAZ_KEY_ID,
          amount: order.amount,
          currency: order.currency,
          name: "samm-mart",
          description: "Payment for order",
          order_id: order.id,
          handler: () => alert("Payment successful!"),
        };
  
        const rzpay = new Razorpay(options);
        rzpay.open();
      } catch (err) {
        console.log(err.message);
      }
    };
  return (
    <div className="payment-section">
      <h3>Order Complete - Make Payment</h3>
      <div className="summary-total">
        <span>Total Payable</span>
        <span>${totalPrice}</span>
      </div>
      <button className="checkout-btn" onClick={handlePayment}>
        Pay Now
      </button>
    </div>
  );
};

export default PaymentSection;
