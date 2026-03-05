import { configureStore } from '@reduxjs/toolkit';
import productReducer from './slices/productSlice';
import cartReducer from './slices/cartSlice';
import wishlistReducer from './slices/wishlistSlice';
import trackingReducer from './slices/trackingSlice';
import profileReducer from './slices/profileSlice';

export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    tracking: trackingReducer,
    profile: profileReducer,
  },
});

export default store;
