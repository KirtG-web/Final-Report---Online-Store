export default function QuantityPicker({ quantity, setQuantity }) {
  return (
    <div className="d-flex gap-2 align-items-center">
      <button className="btn btn-dark" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
      <span>{quantity}</span>
      <button className="btn btn-dark" onClick={() => setQuantity(quantity + 1)}>+</button>
    </div>
  );
}

