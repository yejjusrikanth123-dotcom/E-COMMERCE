import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [
    { id: 1, name: 'Classic Cotton Tee', price: 19.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1618354691551-d0c5db03cbed?w=200&h=200&fit=crop' },
    { id: 2, name: 'Vintage Leather Hat', price: 45.0, category: 'Accessories', image: 'https://images.unsplash.com/photo-1552062407-291fdafc5181?w=200&h=200&fit=crop' },
    { id: 3, name: 'Premium Leather Wallet', price: 59.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=200&h=200&fit=crop' },
    { id: 4, name: 'Running Sneakers', price: 89.99, category: 'Footwear', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop' },
    { id: 5, name: 'UV Protection Sunglasses', price: 35.0, category: 'Accessories', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=200&h=200&fit=crop' },
    { id: 6, name: 'Travel Backpack', price: 79.99, category: 'Bags', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&h=200&fit=crop' },
    { id: 7, name: 'Luxury Analog Watch', price: 149.99, category: 'Watches', image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=200&h=200&fit=crop' },
    { id: 8, name: 'Premium Wireless Earbuds', price: 99.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop' },
    { id: 9, name: 'Portable Bluetooth Speaker', price: 59.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200&h=200&fit=crop' },
    { id: 10, name: 'Premium Notebook Set', price: 24.99, category: 'Stationery', image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=200&h=200&fit=crop' },
    { id: 11, name: 'Designer Polo Shirt', price: 49.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1599599810694-b308ca884cb0?w=200&h=200&fit=crop' },
    { id: 12, name: 'Casual Canvas Hat', price: 29.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=200&h=200&fit=crop' },
    { id: 13, name: 'Formal Slip-On Shoes', price: 75.0, category: 'Footwear', image: 'https://images.unsplash.com/photo-1550366781-b3dc8c5e5f05?w=200&h=200&fit=crop' },
    { id: 14, name: 'Crossbody Messenger Bag', price: 65.0, category: 'Bags', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=200&h=200&fit=crop' },
    { id: 15, name: 'Smart Watch Pro', price: 199.99, category: 'Watches', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop' },
  ],
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
});

export default productSlice.reducer;
