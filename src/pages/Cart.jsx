import { useContext } from "react";
import GlobalContext from "../context/GlobalContext";
import "./Cart.css";

export default function Cart() {
  const { cart, increaseQty, decreaseQty, removeFromCart } = useContext(GlobalContext);

  const total = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);

  return (
    <div className="cart-container">
      <h1>Your Cart</h1>

      {cart.length === 0 && <p>Your cart is empty.</p>}

      {cart.map((p) => (
        <div className="cart-item" key={p.id}>
          <img className="cart-image" src={p.image} alt={p.name} />

          <div className="cart-details">
            <h3>{p.name}</h3>
            <p>${p.price}</p>

            <div className="quantity-controls">
              <button onClick={() => decreaseQty(p.id)}>-</button>
              <span>{p.quantity}</span>
              <button onClick={() => increaseQty(p.id)}>+</button>
            </div>

            <p>Total: ${p.price * p.quantity}</p>
            <button className="remove-btn" onClick={() => removeFromCart(p.id)}>
              Remove
            </button>
          </div>
        </div>
      ))}

      {cart.length > 0 && <h2 className="cart-total">Grand Total: ${total}</h2>}
    </div>
  );
}

