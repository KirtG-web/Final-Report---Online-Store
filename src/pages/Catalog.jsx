import Product from "../components/Product";
import colognes from "../data/colognes";
import "./Catalog.css";

export default function Catalog() {
  return (
    <div className="catalog-container">
      <h1>Catalog</h1>

      <div className="products-grid">
        {colognes.map((product) => (
          <Product key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
