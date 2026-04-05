import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "../App.css";

function Cart() {
  const { cartItems } = useContext(CartContext);

  const totalBill = cartItems.reduce(
    (total, item) =>
      total +
      Number(item.price.replace(/[^0-9]/g, "")) * item.quantity,
    0
  );

  return (
    <div className="cartPage">
      <h1>🛒 Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="emptyCart">Your cart is empty</p>
      ) : (
        <>
          <div className="cartContainer">
            {cartItems.map((item) => (
              <div key={item.id} className="cartCard">
                <img src={item.image} alt={item.name} />

                <div className="cartDetails">
                  <h3>{item.name}</h3>

                  <p className="price">{item.price}</p>

                  <p className="qty">Qty: {item.quantity}</p>

                  <p className="itemTotal">
                    ₹
                    {Number(item.price.replace(/[^0-9]/g, "")) *
                      item.quantity}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="cartSummary">
            <h2>Total Bill: ₹{totalBill}</h2>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;