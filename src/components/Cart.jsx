 import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

const Cart = () => {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);

  /* ---------- load cart ---------- */
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(stored);
  }, []);

  /* ---------- quantity change ---------- */
  const changeQty = (id, amount) => {
    const updated = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity + amount) }
        : item
    );

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  /* ---------- remove ---------- */
  const removeItem = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  /* ---------- totals ---------- */
  const subtotal = cart.reduce(
    (t, item) =>
      t + (item.price + item.modelPrice) * item.quantity - item.tradeIn,
    0
  );

  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  /* ---------- empty ---------- */
  if (cart.length === 0)
    return (
      <div className="empty">
        <h2>Your cart is empty</h2>
        <button onClick={() => navigate("/shop")}>Go Shopping</button>
      </div>
    );

  /* ---------- UI ---------- */
  return (
    <div className="cart-page">
      <h1>Your Cart</h1>

      <div className="cart-container">
        {/* LEFT ITEMS */}
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-card" key={item.id}>
              <div className="info">
                <h3>{item.phoneName}</h3>
                <p>${item.price}</p>
              </div>

              <div className="qty">
                <button onClick={() => changeQty(item.id, -1)}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => changeQty(item.id, 1)}>+</button>
              </div>

              <div className="price">
                ${(item.price * item.quantity).toFixed(2)}
              </div>

              <button
                className="remove"
                onClick={() => removeItem(item.id)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* RIGHT SUMMARY */}
        <div className="cart-summary">
          <h2>Summary</h2>

          <div className="row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="row">
            <span>Tax</span>
            <span>${tax.toFixed(2)}</span>
          </div>

          <div className="total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button
            className="checkout-btn"
            onClick={() => navigate("/checkout")}
          >
            Continue to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
