import React from "react";

const ShippingSection = ({ address, setAddress, onNext }) => {
  return (
    <div className="checkout-section">
      <h3>Enter Shipping Address</h3>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onNext();
        }}
        className="address-form"
      >
        <input
          type="text"
          placeholder="Flat / House No."
          value={address.FlatNo}
          onChange={(e) => setAddress({ ...address, FlatNo: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Street / Address"
          value={address.AddressNo}
          onChange={(e) => setAddress({ ...address, AddressNo: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="City"
          value={address.city}
          onChange={(e) => setAddress({ ...address, city: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="State"
          value={address.state}
          onChange={(e) => setAddress({ ...address, state: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Pin Code"
          value={address.pinCode}
          onChange={(e) => setAddress({ ...address, pinCode: e.target.value })}
          required
        />

        <button type="submit" className="checkout-btn">
          Save & Continue
        </button>
      </form>
    </div>
  );
};

export default ShippingSection;
