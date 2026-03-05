import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateOrderStatus } from '../slices/trackingSlice';
import './OrderTracking.css';

const OrderTracking = () => {
  const orders = useSelector((state) => state.tracking.orders);
  const dispatch = useDispatch();
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Simulate order status updates
  useEffect(() => {
    if (orders.length > 0) {
      const interval = setInterval(() => {
        orders.forEach((order) => {
          const statuses = ['Processing', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];
          const currentIndex = statuses.indexOf(order.status);
          if (currentIndex < statuses.length - 1) {
            dispatch(updateOrderStatus({
              orderId: order.id,
              status: statuses[currentIndex + 1],
            }));
          }
        });
      }, 15000); // Update every 15 seconds for demo

      return () => clearInterval(interval);
    }
  }, [orders, dispatch]);

  const getStatusIcon = (status) => {
    const icons = {
      'Processing': '📋',
      'Packed': '📦',
      'Shipped': '🚚',
      'Out for Delivery': '🏠',
      'Delivered': '✅',
    };
    return icons[status] || '📍';
  };

  const getStatusColor = (status) => {
    const colors = {
      'Processing': '#f39c12',
      'Packed': '#3498db',
      'Shipped': '#9b59b6',
      'Out for Delivery': '#e74c3c',
      'Delivered': '#27ae60',
    };
    return colors[status] || '#95a5a6';
  };

  return (
    <div className="tracking-page">
      <h1>📍 Order Tracking</h1>

      {orders.length === 0 ? (
        <div className="no-orders">
          <p>No orders to track yet.</p>
        </div>
      ) : (
        <div className="tracking-container">
          <div className="orders-list">
            {orders.map((order) => (
              <div
                key={order.id}
                className={`order-card ${selectedOrder?.id === order.id ? 'active' : ''}`}
                onClick={() => setSelectedOrder(order)}
              >
                <div className="order-header">
                  <span className="order-id">Order #{order.id}</span>
                  <span className="order-status" style={{ color: getStatusColor(order.status) }}>
                    {getStatusIcon(order.status)} {order.status}
                  </span>
                </div>
                <div className="order-details-mini">
                  <p>Items: {order.items.length}</p>
                  <p>Total: ${order.totalAmount.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>

          {selectedOrder && (
            <div className="tracking-details">
              <h2>Order Details</h2>

              <section className="detail-section">
                <h3>Order Information</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <label>Order ID:</label>
                    <p>#{selectedOrder.id}</p>
                  </div>
                  <div className="info-item">
                    <label>Status:</label>
                    <p style={{ color: getStatusColor(selectedOrder.status), fontWeight: 'bold' }}>
                      {getStatusIcon(selectedOrder.status)} {selectedOrder.status}
                    </p>
                  </div>
                  <div className="info-item">
                    <label>Total Amount:</label>
                    <p>${selectedOrder.totalAmount.toFixed(2)}</p>
                  </div>
                  <div className="info-item">
                    <label>Payment Method:</label>
                    <p>{selectedOrder.paymentMethod}</p>
                  </div>
                </div>
              </section>

              <section className="detail-section">
                <h3>Shipping Address</h3>
                <p className="address">{selectedOrder.shippingAddress}</p>
              </section>

              <section className="detail-section">
                <h3>Items in Order</h3>
                <div className="items-list">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="item-row">
                      <img src={item.image} alt={item.name} />
                      <div className="item-info">
                        <p className="item-name">{item.name}</p>
                        <p className="item-price">${item.price.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Live Tracking Timeline */}
              <section className="detail-section">
                <h3>📊 Live Tracking Timeline</h3>
                <div className="timeline">
                  {['Processing', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'].map((status) => {
                    const isCompleted = ['Processing', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered']
                      .indexOf(status) <= ['Processing', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered']
                      .indexOf(selectedOrder.status);

                    const statusEntry = selectedOrder.statusHistory.find(h => h.status === status);

                    return (
                      <div key={status} className={`timeline-item ${isCompleted ? 'completed' : ''}`}>
                        <div className="timeline-marker" style={{
                          backgroundColor: isCompleted ? getStatusColor(status) : '#ddd'
                        }}>
                          {isCompleted ? '✓' : '○'}
                        </div>
                        <div className="timeline-content">
                          <p className="status-name">{status}</p>
                          {statusEntry && (
                            <p className="status-time">
                              {new Date(statusEntry.timestamp).toLocaleString()}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="detail-section">
                <h3>Customer Information</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <label>Name:</label>
                    <p>{selectedOrder.customerName}</p>
                  </div>
                  <div className="info-item">
                    <label>Email:</label>
                    <p>{selectedOrder.customerEmail}</p>
                  </div>
                  <div className="info-item">
                    <label>Phone:</label>
                    <p>{selectedOrder.customerPhone}</p>
                  </div>
                </div>
              </section>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default OrderTracking;
