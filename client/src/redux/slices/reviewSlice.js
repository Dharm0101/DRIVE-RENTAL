import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const createReview = createAsyncThunk(
  'review/createReview',
  async (reviewData, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/reviews', reviewData);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to submit review');
    }
  }
);

export const getVehicleReviews = createAsyncThunk(
  'review/getVehicleReviews',
  async (vehicleId, { rejectWithValue }) => {
    try {
      const { data } = await api.get(`/reviews/vehicle/${vehicleId}`);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch reviews');
    }
  }
);

export const deleteReview = createAsyncThunk(
  'review/deleteReview',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/reviews/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete review');
    }
  }
);

const reviewSlice = createSlice({
  name: 'review',
  initialState: {
    reviews: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearReviews: (state) => {
      state.reviews = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(createReview.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(createReview.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.reviews.unshift(payload.review || payload);
    });
    builder.addCase(createReview.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
    builder.addCase(getVehicleReviews.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getVehicleReviews.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.reviews = payload.reviews || payload.data || payload;
    });
    builder.addCase(getVehicleReviews.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
    builder.addCase(deleteReview.fulfilled, (state, { payload }) => {
      state.reviews = state.reviews.filter((r) => r._id !== payload);
    });
  },
});

export const { clearReviews } = reviewSlice.actions;
export default reviewSlice.reducer;
