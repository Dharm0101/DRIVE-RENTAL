import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const getWishlist = createAsyncThunk(
  'wishlist/getWishlist',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/wishlist');
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch wishlist');
    }
  }
);

export const toggleWishlist = createAsyncThunk(
  'wishlist/toggleWishlist',
  async (vehicleId, { rejectWithValue }) => {
    try {
      const { data } = await api.post(`/wishlist/${vehicleId}`);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update wishlist');
    }
  }
);

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    wishlist: [],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getWishlist.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getWishlist.fulfilled, (state, { payload }) => {
      state.loading = false;
      // Backend returns payload.data.vehicles
      state.wishlist = payload?.data?.vehicles || [];
    });
    builder.addCase(getWishlist.rejected, (state) => {
      state.loading = false;
    });
    
    // Toggling updates the entire list from the backend
    builder.addCase(toggleWishlist.fulfilled, (state, { payload }) => {
      // Backend returns payload.data.wishlist.vehicles
      if (payload?.data?.wishlist?.vehicles) {
        state.wishlist = payload.data.wishlist.vehicles;
      }
    });
  },
});

export default wishlistSlice.reducer;
