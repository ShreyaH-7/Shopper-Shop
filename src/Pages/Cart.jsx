import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "../App.css";

function Cart() {
  const { cart, removeFromCart, total } = useContext(CartContext);
  const navigate = useNavigate();

  const placeOrder = () => {
    navigate("/thankyou");
  };

  return (
    <div className="cart-page">
      <h2>My Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.Try adding some products to your cart.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.title} />

              <div>
                <h4>{item.title}</h4>
                <p>₹ {item.price}</p>
                <button onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h3>Total: ₹ {total.toFixed(2)}</h3>

          <button className="order-btn" onClick={placeOrder}>
            Place Order
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
