import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './ui/Navbar';
import Footer from './ui/Footer';
import Home from './ui/Home';
import ProductList from './ui/ProductList';
import OrderSuccess from './ui/OrderSuccess';
import Cart from './ui/Cart';
import Wishlist from './ui/Wishlist';
import Checkout from './ui/Checkout';
import Profile from './ui/Profile';
import OrderTracking from './ui/OrderTracking';
import Signup from './ui/Signup';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="app-container">
      <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/products"
            element={<ProductList search={searchTerm} />}
          />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/tracking" element={<OrderTracking />} />
          <Route path="/order-success" element={<OrderSuccess />} />
        </Routes>
      </main>
      <Footer />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}

export default App;
