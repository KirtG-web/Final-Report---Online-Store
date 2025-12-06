// src/pages/Admin.jsx
import { useState } from "react";

function Admin() {
  // PRODUCT DATA
  const [productName, setProductName] = useState("");
  const [productCategory, setProductCategory] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [products, setProducts] = useState([]);

  // COUPON DATA
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState("");
  const [coupons, setCoupons] = useState([]);

  // SAVE PRODUCT
  const saveProduct = () => {
    if (!productName || !productCategory || !productPrice) return;

    const newProduct = {
      name: productName,
      category: productCategory,
      price: Number(productPrice),
    };

    setProducts([...products, newProduct]);
    setProductName("");
    setProductCategory("");
    setProductPrice("");
  };

  // SAVE COUPON
  const saveCoupon = () => {
    if (!couponCode || !couponDiscount) return;

    const newCoupon = {
      code: couponCode,
      discount: Number(couponDiscount),
    };

    setCoupons([...coupons, newCoupon]);
    setCouponCode("");
    setCouponDiscount("");
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-5">Admin Page</h1>

      <div className="row">
        {/* LEFT SIDE — products */}
        <div className="col-md-6 mb-4">
          <h3>Add Products</h3>
          <input
            type="text"
            placeholder="Product Name"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className="form-control mb-2"
          />
          <input
            type="text"
            placeholder="Category"
            value={productCategory}
            onChange={(e) => setProductCategory(e.target.value)}
            className="form-control mb-2"
          />
          <input
            type="number"
            placeholder="Price"
            value={productPrice}
            onChange={(e) => setProductPrice(e.target.value)}
            className="form-control mb-2"
          />
          <button className="btn btn-dark" onClick={saveProduct}>
            Save Product
          </button>

          <ul className="mt-3">
            {products.map((p, i) => (
              <li key={i}>
                {p.name} — {p.category} — ${p.price}
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT SIDE — coupons */}
        <div className="col-md-6 mb-4">
          <h3>Add Coupons</h3>
          <input
            type="text"
            placeholder="Coupon Code"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
            className="form-control mb-2"
          />
          <input
            type="number"
            placeholder="Discount %"
            value={couponDiscount}
            onChange={(e) => setCouponDiscount(e.target.value)}
            className="form-control mb-2"
          />
          <button className="btn btn-dark" onClick={saveCoupon}>
            Save Coupon
          </button>

          <ul className="mt-3">
            {coupons.map((c, i) => (
              <li key={i}>
                {c.code} — {c.discount}% Off
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Admin;

