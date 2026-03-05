import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to ShopEasy</h1>
          <p>Your One-Stop Shop for Quality Products</p>
          <Link to="/products" className="hero-btn">
            Start Shopping Now
          </Link>
        </div>
        <div className="hero-image">
          <div className="hero-placeholder">🛍️</div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose ShopEasy?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p>Get your orders delivered quickly with real-time tracking</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💳</div>
            <h3>Multiple Payment Options</h3>
            <p>Pay with COD or UPI - choose what's convenient for you</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">❤️</div>
            <h3>Wishlist Feature</h3>
            <p>Save your favorite items and buy them later</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📍</div>
            <h3>Live Tracking</h3>
            <p>Track your orders in real-time from dispatch to delivery</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👤</div>
            <h3>User Profile</h3>
            <p>Manage your account and preferences easily</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure Shopping</h3>
            <p>Safe and secure transactions for your peace of mind</p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="categories-grid">
          <Link to="/products" className="category-card">
            <div className="category-icon">👕</div>
            <h3>Clothing</h3>
          </Link>
          <Link to="/products" className="category-card">
            <div className="category-icon">👜</div>
            <h3>Accessories</h3>
          </Link>
          <Link to="/products" className="category-card">
            <div className="category-icon">👟</div>
            <h3>Footwear</h3>
          </Link>
          <Link to="/products" className="category-card">
            <div className="category-icon">⌚</div>
            <h3>Watches</h3>
          </Link>
          <Link to="/products" className="category-card">
            <div className="category-icon">🎧</div>
            <h3>Electronics</h3>
          </Link>
          <Link to="/products" className="category-card">
            <div className="category-icon">🎒</div>
            <h3>Bags</h3>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-content">
          <h2>Ready to Shop?</h2>
          <p>Browse through our amazing collection of products</p>
          <Link to="/products" className="cta-btn">
            View All Products
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stat-item">
          <h3>10,000+</h3>
          <p>Products</p>
        </div>
        <div className="stat-item">
          <h3>50,000+</h3>
          <p>Happy Customers</p>
        </div>
        <div className="stat-item">
          <h3>100+</h3>
          <p>Brands</p>
        </div>
        <div className="stat-item">
          <h3>24/7</h3>
          <p>Support</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
