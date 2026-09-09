import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const getErrorMessage = (err, fallback) => {
  const data = err.response?.data;
  return data?.message || data?.error || data?.errors?.[0]?.message || fallback;
};

export const createBooking = createAsyncThunk(
  'booking/createBooking',
  async (bookingData, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/bookings', bookingData);
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to create booking'));
    }
  }
);

export const getMyBookings = createAsyncThunk(
  'booking/getMyBookings',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/bookings/my-bookings');
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to fetch bookings'));
    }
  }
);

export const getOwnerBookings = createAsyncThunk(
  'booking/getOwnerBookings',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/bookings/owner/bookings');
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to fetch owner bookings'));
    }
  }
);

export const getBooking = createAsyncThunk(
  'booking/getBooking',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await api.get(`/bookings/${id}`);
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to fetch booking'));
    }
  }
);

export const confirmBooking = createAsyncThunk(
  'booking/confirmBooking',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await api.put(`/bookings/${id}/confirm`);
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to confirm booking'));
    }
  }
);

export const cancelBooking = createAsyncThunk(
  'booking/cancelBooking',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await api.put(`/bookings/${id}/cancel`);
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to cancel booking'));
    }
  }
);

export const completeBooking = createAsyncThunk(
  'booking/completeBooking',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await api.put(`/bookings/${id}/complete`);
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to complete booking'));
    }
  }
);

export const extendBooking = createAsyncThunk(
  'booking/extendBooking',
  async ({ id, newEndDate }, { rejectWithValue }) => {
    try {
      const { data } = await api.put(`/bookings/${id}/extend`, { newEndDate });
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to extend booking'));
    }
  }
);

export const getAllBookings = createAsyncThunk(
  'booking/getAllBookings',
  async (params = {}, { rejectWithValue }) => {
    try {
      const queryString = new URLSearchParams(params).toString();
      const { data } = await api.get(`/bookings/admin/all?${queryString}`);
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to fetch all bookings'));
    }
  }
);

const updateBookingInList = (list, updated) =>
  list.map((b) => (b._id === updated._id ? updated : b));

const bookingSlice = createSlice({
  name: 'booking',
  initialState: {
    bookings: [],
    booking: null,
    ownerBookings: [],
    allBookings: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearBooking: (state) => {
      state.booking = null;
    },
    clearBookingError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Create
    builder.addCase(createBooking.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(createBooking.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.booking = payload.data?.booking || payload.booking || payload;
    });
    builder.addCase(createBooking.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
    // My bookings
    builder.addCase(getMyBookings.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getMyBookings.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.bookings = payload.data?.bookings || payload.bookings || [];
    });
    builder.addCase(getMyBookings.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
    // Owner bookings
    builder.addCase(getOwnerBookings.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getOwnerBookings.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.ownerBookings = payload.data?.bookings || payload.bookings || [];
    });
    builder.addCase(getOwnerBookings.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
    // Get single
    builder.addCase(getBooking.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getBooking.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.booking = payload.data?.booking || payload.booking || payload;
    });
    builder.addCase(getBooking.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
    // Confirm
    builder.addCase(confirmBooking.fulfilled, (state, { payload }) => {
      const updated = payload.data?.booking || payload.booking || payload;
      state.ownerBookings = updateBookingInList(state.ownerBookings, updated);
      state.bookings = updateBookingInList(state.bookings, updated);
      if (state.booking?._id === updated._id) state.booking = updated;
    });
    // Cancel
    builder.addCase(cancelBooking.fulfilled, (state, { payload }) => {
      const updated = payload.data?.booking || payload.booking || payload;
      state.bookings = updateBookingInList(state.bookings, updated);
      state.ownerBookings = updateBookingInList(state.ownerBookings, updated);
      if (state.booking?._id === updated._id) state.booking = updated;
    });
    // Complete
    builder.addCase(completeBooking.fulfilled, (state, { payload }) => {
      const updated = payload.data?.booking || payload.booking || payload;
      state.ownerBookings = updateBookingInList(state.ownerBookings, updated);
      state.bookings = updateBookingInList(state.bookings, updated);
      if (state.booking?._id === updated._id) state.booking = updated;
    });
    // Extend
    builder.addCase(extendBooking.fulfilled, (state, { payload }) => {
      const updated = payload.data?.booking || payload.booking || payload;
      state.bookings = updateBookingInList(state.bookings, updated);
      if (state.booking?._id === updated._id) state.booking = updated;
    });
    // All bookings (admin)
    builder.addCase(getAllBookings.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getAllBookings.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.allBookings = payload.data?.bookings || payload.bookings || [];
    });
    builder.addCase(getAllBookings.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
  },
});

export const { clearBooking, clearBookingError } = bookingSlice.actions;
export default bookingSlice.reducer;
