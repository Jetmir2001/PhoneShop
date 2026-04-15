 import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

const Checkout = () => {
  const navigate = useNavigate();

  /* =========================
     CART (from localStorage)
  ========================== */
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(stored);
  }, []);

  /* =========================
     SHIPPING
  ========================== */
  const [shipping, setShipping] = useState({
    name: "",
    address: "",
    city: "",
    zip: "",
    country: "",
    phone: "",
  });

  const handleShipping = (e) =>
    setShipping({ ...shipping, [e.target.name]: e.target.value });

  /* =========================
     DELIVERY
  ========================== */
  const deliveryMethods = {
    standard: { label: "Standard (5–7 days)", cost: 0 },
    express: { label: "Express (1–2 days)", cost: 15 },
  };

  const [delivery, setDelivery] = useState("standard");

  /* =========================
     PAYMENT
  ========================== */
  const [card, setCard] = useState({
    holder: "",
    number: "",
    expiry: "",
    cvc: "",
  });

  const handleCard = (e) =>
    setCard({ ...card, [e.target.name]: e.target.value });

  /* =========================
     CALCULATIONS
  ========================== */
  const taxRate = 0.08;

  const subtotal = cart.reduce((total, item) => {
    const accessoriesTotal = (item.accessories || []).reduce(
      (t, a) => t + a.price,
      0
    );

    const base =
      item.price +
      (item.modelPrice || 0) +
      accessoriesTotal -
      (item.tradeIn || 0);

    return total + base * (item.quantity || 1);
  }, 0);

  const deliveryCost = deliveryMethods[delivery].cost;
  const tax = subtotal * taxRate;
  const total = subtotal + tax + deliveryCost;

  /* =========================
     VALIDATION
  ========================== */
  const isShippingValid = Object.values(shipping).every(Boolean);
  const isPaymentValid = Object.values(card).every(Boolean);

  /* =========================
     PAYMENT HANDLER
  ========================== */
  const handlePay = () => {
    if (!isShippingValid) {
      alert("Please complete shipping details.");
      return;
    }

    if (!isPaymentValid) {
      alert("Please complete payment details.");
      return;
    }

    alert(`✅ Payment successful!\nTotal: $${total.toFixed(2)}`);

    /* clear cart after success */
    localStorage.removeItem("cart");

    navigate("/");
  };

  /* =========================
     EMPTY CART
  ========================== */
  if (cart.length === 0)
    return <p className="empty">Your cart is empty.</p>;

  /* =========================
     UI
  ========================== */
  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-container">
        {/* LEFT SIDE */}
        <div className="left">
          {/* SHIPPING */}
          <section>
            <h2>Shipping Information</h2>

            <div className="form">
              <input name="name" placeholder="Full Name" onChange={handleShipping} />
              <input name="address" placeholder="Address" onChange={handleShipping} />

              <div className="row">
                <input name="city" placeholder="City" onChange={handleShipping} />
                <input name="zip" placeholder="ZIP Code" onChange={handleShipping} />
              </div>

              <div className="row">
                <input name="country" placeholder="Country" onChange={handleShipping} />
                <input name="phone" placeholder="Phone" onChange={handleShipping} />
              </div>
            </div>
          </section>

          {/* DELIVERY */}
          <section>
            <h2>Delivery Method</h2>

            <div className="delivery">
              {Object.entries(deliveryMethods).map(([key, d]) => (
                <label
                  key={key}
                  className={delivery === key ? "selected" : ""}
                >
                  <input
                    type="radio"
                    checked={delivery === key}
                    onChange={() => setDelivery(key)}
                  />
                  {d.label}
                  {d.cost > 0 && ` (+$${d.cost})`}
                </label>
              ))}
            </div>
          </section>

          {/* PAYMENT */}
          <section>
            <h2>Payment Details</h2>

            <div className="card-preview">
              <div className="chip" />
              <p className="number">
                {card.number || "•••• •••• •••• ••••"}
              </p>

              <div className="card-footer">
                <span>{card.holder || "CARD HOLDER"}</span>
                <span>{card.expiry || "MM/YY"}</span>
              </div>
            </div>

            <div className="form">
              <input name="holder" placeholder="Cardholder Name" onChange={handleCard} />
              <input name="number" placeholder="Card Number" onChange={handleCard} />
              <div className="row">
                <input name="expiry" placeholder="MM/YY" onChange={handleCard} />
                <input name="cvc" placeholder="CVC" onChange={handleCard} />
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT SIDE */}
        <div className="summary">
          <h2>Order Summary</h2>

          {cart.map((item, i) => (
            <div className="item" key={i}>
              <span>
                {item.phoneName} x{item.quantity || 1}
              </span>
              <span>
                ${(item.price * (item.quantity || 1)).toFixed(2)}
              </span>
            </div>
          ))}

          <div className="item">
            <span>Delivery</span>
            <span>${deliveryCost.toFixed(2)}</span>
          </div>

          <div className="item">
            <span>Tax</span>
            <span>${tax.toFixed(2)}</span>
          </div>

          <div className="total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button
            className="pay-btn"
            disabled={!isShippingValid || !isPaymentValid}
            onClick={handlePay}
          >
            Pay ${total.toFixed(2)}
          </button>

          <p className="secure">🔒 Secure payment</p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
