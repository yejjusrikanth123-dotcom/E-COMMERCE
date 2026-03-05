import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { setPaymentMethod, setShippingAddress, clearCart, placeOrder } from '../slices/cartSlice';
import { createOrder } from '../slices/trackingSlice';
import { useNavigate } from 'react-router-dom';
import './Checkout.css';

const Checkout = () => {
  const items = useSelector((state) => state.cart.items);
  const paymentMethod = useSelector((state) => state.cart.paymentMethod);
  const shippingAddress = useSelector((state) => state.cart.shippingAddress);
  const user = useSelector((state) => state.profile.user);
  const [address, setAddress] = useState(shippingAddress || user.address);
  const [upiId, setUpiId] = useState('');
  const [showOrderConfirm, setShowOrderConfirm] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const total = items.reduce((sum, item) => sum + item.price, 0);

  const handlePaymentMethodChange = (method) => {
    dispatch(setPaymentMethod(method));
  };

  const handlePlaceOrder = () => {
    if (!address.trim()) {
      toast.error('Please enter shipping address');
      return;
    }

    if (paymentMethod === 'UPI' && !upiId.trim()) {
      toast.error('Please enter UPI ID');
      return;
    }

    setShowOrderConfirm(true);
  };

  const confirmOrder = () => {
    dispatch(setShippingAddress(address));
    
    const order = {
      items,
      totalAmount: total,
      paymentMethod,
      shippingAddress: address,
      upiId: paymentMethod === 'UPI' ? upiId : null,
      customerName: user.name,
      customerEmail: user.email,
      customerPhone: user.phone,
    };

    dispatch(createOrder(order));
    dispatch(placeOrder());
    dispatch(clearCart());
    toast.success('Order placed successfully! 🎉');
    navigate('/order-success');
  };

  if (items.length === 0) {
    return (
      <div className="checkout-page">
        <div className="empty-checkout">
          <p>Your cart is empty. Add items to checkout.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>
      <div className="checkout-container">
        <div className="checkout-main">
          {/* Order Summary */}
          <section className="order-summary">
            <h2>Order Summary</h2>
            <div className="items-list">
              {items.map((item, idx) => (
                <div key={idx} className="summary-item">
                  <span>{item.name}</span>
                  <span>${item.price.toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="summary-total">
              <strong>Total: ${total.toFixed(2)}</strong>
            </div>
          </section>

          {/* Shipping Address */}
          <section className="shipping-section">
            <h2>Shipping Address</h2>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter your shipping address"
              className="address-input"
              rows="4"
            />
          </section>

          {/* Payment Method */}
          <section className="payment-section">
            <h2>Payment Method</h2>
            <div className="payment-options">
              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="COD"
                  checked={paymentMethod === 'COD'}
                  onChange={() => handlePaymentMethodChange('COD')}
                />
                <span>💵 Cash on Delivery (COD)</span>
              </label>
              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="UPI"
                  checked={paymentMethod === 'UPI'}
                  onChange={() => handlePaymentMethodChange('UPI')}
                />
                <span>📱 UPI Payment</span>
              </label>
            </div>

            {paymentMethod === 'UPI' && (
              <div className="upi-input">
                <input
                  type="text"
                  placeholder="Enter UPI ID (e.g., username@bank)"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="upi-field"
                />
              </div>
            )}

            {paymentMethod === 'COD' && (
              <div className="cod-notice">
                <p>✓ Pay when you receive your order</p>
              </div>
            )}
          </section>

          {/* Place Order Button */}
          <button onClick={handlePlaceOrder} className="place-order-btn">
            Place Order - ${total.toFixed(2)}
          </button>
        </div>

        {/* Sidebar - Customer Info */}
        <aside className="checkout-sidebar">
          <section className="customer-info">
            <h3>Customer Information</h3>
            <div className="info-item">
              <label>Name:</label>
              <p>{user.name}</p>
            </div>
            <div className="info-item">
              <label>Email:</label>
              <p>{user.email}</p>
            </div>
            <div className="info-item">
              <label>Phone:</label>
              <p>{user.phone}</p>
            </div>
          </section>
        </aside>
      </div>

      {/* Order Confirmation Modal */}
      {showOrderConfirm && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Confirm Order</h2>
            <div className="confirm-details">
              <p><strong>Items:</strong> {items.length} item(s)</p>
              <p><strong>Total Amount:</strong> ${total.toFixed(2)}</p>
              <p><strong>Payment Method:</strong> {paymentMethod}</p>
              <p><strong>Shipping Address:</strong> {address}</p>
            </div>
            <div className="modal-actions">
              <button onClick={() => setShowOrderConfirm(false)} className="cancel-btn">
                Cancel
              </button>
              <button onClick={confirmOrder} className="confirm-btn">
                Confirm & Place Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
