 import { useNavigate } from "react-router-dom";
import "./CartModal.css";

export default function CartModal({ isOpen, onClose }) {
  const navigate = useNavigate();

  if (!isOpen) return null;

  return (
    <div className="cart-modal-overlay" onClick={onClose}>
      <div
        className="cart-modal-box"
        onClick={(e) => e.stopPropagation()} // prevent close when clicking inside
      >
        <h2>Added to Cart ✓</h2>
        <p>Your item has been added successfully.</p>

        <div className="cart-modal-actions">
          <button className="continue-btn" onClick={onClose}>
            Continue Shopping
          </button>

          <button
            className="cart-btn"
            onClick={() => navigate("/cart")}
          >
            Go to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
