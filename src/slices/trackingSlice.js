import { createSlice } from '@reduxjs/toolkit';

const trackingSlice = createSlice({
  name: 'tracking',
  initialState: {
    orders: [],
  },
  reducers: {
    createOrder(state, action) {
      const order = {
        id: Date.now(),
        ...action.payload,
        status: 'Processing',
        createdAt: new Date().toISOString(),
        statusHistory: [
          { status: 'Processing', timestamp: new Date().toISOString() },
        ],
      };
      state.orders.unshift(order);
    },
    updateOrderStatus(state, action) {
      const { orderId, status } = action.payload;
      const order = state.orders.find(o => o.id === orderId);
      if (order) {
        order.status = status;
        order.statusHistory.push({
          status,
          timestamp: new Date().toISOString(),
        });
      }
    },
  },
});

export const { createOrder, updateOrderStatus } = trackingSlice.actions;
export default trackingSlice.reducer;
