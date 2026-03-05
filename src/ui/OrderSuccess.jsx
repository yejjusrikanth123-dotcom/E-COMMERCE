import React from 'react';
import { useDispatch } from 'react-redux';
import { clearCart, resetOrder } from '../slices/cartSlice';
import { Link } from 'react-router-dom';
import './OrderSuccess.css';

const OrderSuccess = () => {
  const dispatch = useDispatch();
  const handleBack = () => {
    // reset order state and clear cart
    dispatch(resetOrder());
    dispatch(clearCart());
  };

  return (
    <div className="order-success">
      <h2>🎉 Order Successful!</h2>
      <p>Thank you for your purchase. Your order has been placed successfully.</p>
      <Link to="/" onClick={handleBack} className="back-home">
        Continue Shopping
      </Link>
    </div>
  );
};

export default OrderSuccess;
