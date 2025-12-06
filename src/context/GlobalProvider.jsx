import { useState } from "react";
import GlobalContext from "./GlobalContext";

export default function GlobalProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addProductToCart = (product) => {
    const existing = cart.find((p) => p.id === product.id);
    if (existing) {
      setCart(cart.map((p) => p.id === product.id ? { ...p, quantity: p.quantity + product.quantity } : p));
    } else {
      setCart([...cart, product]);
    }
  };

  const removeProductFromCart = (id) => setCart(cart.filter((p) => p.id !== id));
  const clearCart = () => setCart([]);

  return (
    <GlobalContext.Provider value={{ cart, addProductToCart, removeProductFromCart, clearCart }}>
      {children}
    </GlobalContext.Provider>
  );
}