import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Header({ isLoggedIn, setIsLoggedIn }) {
  const { cartItems } = useContext(CartContext);

  // ✅ total quantity
  const totalItems = cartItems?.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="header">
      <div className="logo">
        🛍️ <span>ShopSphere</span>
      </div>

      <div className="nav">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/posts">Posts</Link>
        <Link to="/users">Users</Link>

        {/* ✅ CART ICON ONLY + COUNT */}
        <Link to="/cart" className="cartIcon">
          🛒 {totalItems}
        </Link>

        <button
          className="navBtn"
          onClick={() => setIsLoggedIn(!isLoggedIn)}
        >
          {isLoggedIn ? "Logout" : "Login"}
        </button>
      </div>
    </div>
  );
}

export default Header;