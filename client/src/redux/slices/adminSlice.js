import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const getUsers = createAsyncThunk(
  'admin/getUsers',
  async (params = {}, { rejectWithValue }) => {
    try {
      const queryString = new URLSearchParams(params).toString();
      const { data } = await api.get(`/users?${queryString}`);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch users');
    }
  }
);

export const toggleUserStatus = createAsyncThunk(
  'admin/toggleUserStatus',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await api.put(`/users/${id}/status`);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to toggle user status');
    }
  }
);

export const deleteUser = createAsyncThunk(
  'admin/deleteUser',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/users/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete user');
    }
  }
);

export const getDashboardStats = createAsyncThunk(
  'admin/getDashboardStats',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/users/dashboard-stats');
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch stats');
    }
  }
);

const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    users: [],
    stats: null,
    loading: false,
    error: null,
    page: 1,
    pages: 1,
    total: 0,
  },
  reducers: {
    clearAdminError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Get users
    builder.addCase(getUsers.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getUsers.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.users = payload?.data?.users || payload.users || payload.data || payload;
      state.page = payload?.data?.page || payload.page || 1;
      state.pages = payload?.data?.pages || payload.pages || 1;
      state.total = payload?.data?.total || payload.total || (state.users || []).length;
    });
    builder.addCase(getUsers.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
    // Toggle status
    builder.addCase(toggleUserStatus.fulfilled, (state, { payload }) => {
      const updated = payload?.data?.user || payload.user || payload;
      state.users = state.users.map((u) =>
        u._id === updated._id ? updated : u
      );
    });
    // Delete user
    builder.addCase(deleteUser.fulfilled, (state, { payload }) => {
      state.users = state.users.filter((u) => u._id !== payload);
    });
    // Dashboard stats
    builder.addCase(getDashboardStats.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getDashboardStats.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.stats = payload?.data || payload.stats || payload;
    });
    builder.addCase(getDashboardStats.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
  },
});

export const { clearAdminError } = adminSlice.actions;
export default adminSlice.reducer;
