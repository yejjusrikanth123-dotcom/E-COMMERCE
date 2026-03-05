import { createSlice } from '@reduxjs/toolkit';

const profileSlice = createSlice({
  name: 'profile',
  initialState: {
    user: {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1-800-000-0000',
      address: '123 Main Street, City, State 12345',
      profileImage: 'https://images.unsplash.com/photo-1511367461735-48270afacf26?w=100&h=100&fit=crop',
    },
  },
  reducers: {
    updateProfile(state, action) {
      state.user = { ...state.user, ...action.payload };
    },
  },
});

export const { updateProfile } = profileSlice.actions;
export default profileSlice.reducer;
