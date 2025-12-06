import { Link } from "react-router-dom";
import { useContext } from "react";
import GlobalContext from "../context/GlobalContext";
import "./Navbar.css";

function Navbar() {
  const { cart } = useContext(GlobalContext);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="brand">Men's Cologne Store</Link>
      </div>

      <div className="navbar-right">
        <Link to="/">Home</Link>
        <Link to="/catalog">Catalog</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/admin">Admin</Link>
        <Link to="/cart">Cart ({cart.length})</Link>
      </div>
    </nav>
  );
}

export default Navbar;






