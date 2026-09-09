import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const getErrorMessage = (err, fallback) => {
  const data = err.response?.data;
  return data?.message || data?.error || data?.errors?.[0]?.message || fallback;
};

export const getNotifications = createAsyncThunk(
  'notification/getNotifications',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/notifications');
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to fetch notifications'));
    }
  }
);

export const getUnreadCount = createAsyncThunk(
  'notification/getUnreadCount',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/notifications/unread-count');
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to fetch count'));
    }
  }
);

export const markAsRead = createAsyncThunk(
  'notification/markAsRead',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await api.put(`/notifications/${id}/read`);
      return { id, ...data };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to mark as read'));
    }
  }
);

export const markAllAsRead = createAsyncThunk(
  'notification/markAllAsRead',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.put('/notifications/read-all');
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to mark all as read'));
    }
  }
);

export const deleteNotification = createAsyncThunk(
  'notification/deleteNotification',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/notifications/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to delete notification'));
    }
  }
);

const notificationSlice = createSlice({
  name: 'notification',
  initialState: {
    notifications: [],
    unreadCount: 0,
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getNotifications.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getNotifications.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.notifications = payload.data?.notifications || payload.notifications || [];
    });
    builder.addCase(getNotifications.rejected, (state) => {
      state.loading = false;
    });
    builder.addCase(getUnreadCount.fulfilled, (state, { payload }) => {
      state.unreadCount = payload.data?.count ?? payload.count ?? payload.unreadCount ?? 0;
    });
    builder.addCase(markAsRead.fulfilled, (state, { payload }) => {
      state.notifications = state.notifications.map((n) =>
        n._id === payload.id ? { ...n, isRead: true } : n
      );
      state.unreadCount = Math.max(0, state.unreadCount - 1);
    });
    builder.addCase(markAllAsRead.fulfilled, (state) => {
      state.notifications = state.notifications.map((n) => ({ ...n, isRead: true }));
      state.unreadCount = 0;
    });
    builder.addCase(deleteNotification.fulfilled, (state, { payload }) => {
      const deleted = state.notifications.find((n) => n._id === payload);
      state.notifications = state.notifications.filter((n) => n._id !== payload);
      if (deleted && !deleted.isRead) {
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    });
  },
});

export default notificationSlice.reducer;
