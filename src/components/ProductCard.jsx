import { useState, useContext, useCallback } from "react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "../App.css";

const ProductCard = React.memo((props) => {
  const [added, setAdded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [imageHovered, setImageHovered] = useState(false);
  const [count, setCount] = useState(0);

  const navigate = useNavigate();

  const context = useContext(CartContext);
  const addToCart = context?.addToCart; // ✅ CHANGED

  const numericPrice = Number(props.price.replace(/[^0-9]/g, ""));
  const totalPrice = numericPrice * count;

  // ✅ UPDATED FUNCTION (USES QUANTITY)
  const handleAddToCart = useCallback(() => {
    if (count === 0) {
      alert("Please select quantity first"); // ✅ UX FIX
      return;
    }

    setAdded(true);

    if (addToCart) {
      addToCart(props, count); // ✅ PASS COUNT
    }
  }, [count, addToCart, props]);

  return (
    <div>
      <div
        className={`card ${isHovered ? "card-hover" : ""}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => navigate(`/product/${props.id}`)}
      >
        <div className="badge">Best Seller</div>

        <div
          className="imageContainer"
          onMouseEnter={() => setImageHovered(true)}
          onMouseLeave={() => setImageHovered(false)}
        >
          <img
            src={props.image}
            alt="product"
            className={`image ${imageHovered ? "image-hover" : ""}`}
          />
        </div>

        <div className="content">
          <div className="categoryTag">
            {props.category || "General"}
          </div>

          <h2 className="title">{props.name}</h2>

          <p className="subtitle">{props.description}</p>

          <div className="ratingContainer">
            <div className="stars">★★★★★</div>
            <span className="reviewCount">{props.reviews}</span>
          </div>

          <div className="priceContainer">
            <span className="originalPrice">{props.originalPrice}</span>
            <span className="price">{props.price}</span>
            <span className="discount">40% OFF</span>
          </div>

          <div className="features">
            {props.features.map((item, index) => (
              <span key={index} className="feature">
                {item}
              </span>
            ))}
          </div>

          {/* ✅ COUNTER */}
          <div className="counter">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setCount(count + 1);
              }}
            >
              +
            </button>

            <span>{count}</span>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setCount(count > 0 ? count - 1 : 0);
              }}
            >
              −
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setCount(0);
              }}
            >
              Reset
            </button>
          </div>

          {count > 0 && (
            <p style={{ fontWeight: "bold", marginBottom: "8px" }}>
              Total: ₹{totalPrice}
            </p>
          )}

          {/* ✅ ADD TO CART */}
          <button
            className={`button ${added ? "buttonAdded" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              handleAddToCart();
            }}
          >
            {added ? "✔ Added to Cart" : "🛒 Add to Cart"}
          </button>

          <p className="deliveryInfo">
            🚚 Free delivery by <strong>Tomorrow</strong>
          </p>
        </div>
      </div>
    </div>
  );
});

export default ProductCard;