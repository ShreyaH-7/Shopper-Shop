import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { SearchContext } from "../context/SearchContext";
import "../App.css";

function Header() {
  const { search, setSearch } = useContext(SearchContext);

  return (
    <header className="header">
      <h1 className="logo">Shopper Shop</h1>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/register">Register</Link>
        <Link to="/login">Login</Link>
      </nav>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
    </header>
  );
}

export default Header;
