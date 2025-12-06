import React, { useContext } from "react";
import GlobalContext from "../context/GlobalContext";
import "./Product.css";

const Product = ({ product }) => {
  const { addToCart } = useContext(GlobalContext);

  return (
    <div className="product-card">
      <img className="product-image" src={product.image} alt={product.name} />

      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p className="product-price">${product.price}</p>

      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
};

export default Product;
