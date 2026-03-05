import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import SearchBar from './SearchBar';
import './Navbar.css';

const Navbar = ({ searchTerm, setSearchTerm }) => {
  const cartCount = useSelector((state) => state.cart.items.length);
  const wishlistCount = useSelector((state) => state.wishlist.items.length);

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        🛒 ShopEasy
      </Link>
      <SearchBar value={searchTerm} onChange={setSearchTerm} />
      <div className="nav-links">
        <Link to="/wishlist" className="nav-link wishlist-link">
          ❤️ Wishlist ({wishlistCount})
        </Link>
        <Link to="/cart" className="nav-link cart-link">
          Cart ({cartCount})
        </Link>
        <Link to="/tracking" className="nav-link tracking-link">
          📍 Tracking
        </Link>
        <Link to="/profile" className="nav-link profile-link">
          👤 Profile
        </Link>
        <Link to="/signup" className="nav-link signup-link">
          ✍️ Sign Up
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
