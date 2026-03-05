import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    orderPlaced: false,
    paymentMethod: 'COD',
    shippingAddress: '',
  },
  reducers: {
    addToCart(state, action) {
      state.items.push(action.payload);
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((_, idx) => idx !== action.payload);
    },
    clearCart(state) {
      state.items = [];
    },
    placeOrder(state) {
      state.orderPlaced = true;
    },
    resetOrder(state) {
      state.orderPlaced = false;
    },
    setPaymentMethod(state, action) {
      state.paymentMethod = action.payload;
    },
    setShippingAddress(state, action) {
      state.shippingAddress = action.payload;
    },
  },
});

export const { addToCart, removeFromCart, clearCart, placeOrder, resetOrder, setPaymentMethod, setShippingAddress } = cartSlice.actions;
export default cartSlice.reducer;
