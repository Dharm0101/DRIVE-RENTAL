import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const getErrorMessage = (err, fallback) => {
  const data = err.response?.data;
  return data?.message || data?.error || data?.errors?.[0]?.message || fallback;
};

export const getVehicles = createAsyncThunk(
  'vehicle/getVehicles',
  async (params = {}, { rejectWithValue }) => {
    try {
      const queryString = new URLSearchParams(params).toString();
      const { data } = await api.get(`/vehicles?${queryString}`);
      if (!data || typeof data !== 'object' || (!data.data?.vehicles && !Array.isArray(data.vehicles))) {
        return rejectWithValue('Invalid API response. Please check that the backend API URL is configured correctly.');
      }
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to fetch vehicles'));
    }
  }
);

export const getVehicle = createAsyncThunk(
  'vehicle/getVehicle',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await api.get(`/vehicles/${id}`);
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to fetch vehicle'));
    }
  }
);

export const createVehicle = createAsyncThunk(
  'vehicle/createVehicle',
  async (formData, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/vehicles', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to create vehicle'));
    }
  }
);

export const updateVehicle = createAsyncThunk(
  'vehicle/updateVehicle',
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const { data } = await api.put(`/vehicles/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to update vehicle'));
    }
  }
);

export const deleteVehicle = createAsyncThunk(
  'vehicle/deleteVehicle',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/vehicles/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to delete vehicle'));
    }
  }
);

export const getMyVehicles = createAsyncThunk(
  'vehicle/getMyVehicles',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/vehicles/my/vehicles');
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to fetch your vehicles'));
    }
  }
);

export const getPendingVehicles = createAsyncThunk(
  'vehicle/getPendingVehicles',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/vehicles/pending/all');
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to fetch pending vehicles'));
    }
  }
);

export const approveVehicle = createAsyncThunk(
  'vehicle/approveVehicle',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const { data } = await api.put(`/vehicles/${id}/approve`, { status });
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to update vehicle status'));
    }
  }
);

const vehicleSlice = createSlice({
  name: 'vehicle',
  initialState: {
    vehicles: [],
    vehicle: null,
    myVehicles: [],
    pendingVehicles: [],
    loading: false,
    error: null,
    page: 1,
    pages: 1,
    total: 0,
  },
  reducers: {
    clearVehicle: (state) => {
      state.vehicle = null;
    },
    clearVehicleError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Get vehicles
    builder.addCase(getVehicles.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(getVehicles.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.vehicles = payload.data?.vehicles || payload.vehicles || [];
      state.page = payload.data?.page || payload.page || 1;
      state.pages = payload.data?.pages || payload.pages || 1;
      state.total = payload.data?.total || payload.total || state.vehicles.length;
    });
    builder.addCase(getVehicles.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
    // Get single vehicle
    builder.addCase(getVehicle.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(getVehicle.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.vehicle = payload.data?.vehicle || payload.vehicle || payload;
    });
    builder.addCase(getVehicle.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
    // Create vehicle
    builder.addCase(createVehicle.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(createVehicle.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.myVehicles.unshift(payload.data?.vehicle || payload.vehicle || payload);
    });
    builder.addCase(createVehicle.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
    // Update vehicle
    builder.addCase(updateVehicle.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(updateVehicle.fulfilled, (state, { payload }) => {
      state.loading = false;
      const updated = payload.data?.vehicle || payload.vehicle || payload;
      state.myVehicles = state.myVehicles.map((v) =>
        v._id === updated._id ? updated : v
      );
      if (state.vehicle?._id === updated._id) {
        state.vehicle = updated;
      }
    });
    builder.addCase(updateVehicle.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
    // Delete vehicle
    builder.addCase(deleteVehicle.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(deleteVehicle.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.myVehicles = state.myVehicles.filter((v) => v._id !== payload);
    });
    builder.addCase(deleteVehicle.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
    // My vehicles
    builder.addCase(getMyVehicles.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getMyVehicles.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.myVehicles = payload.data?.vehicles || payload.vehicles || [];
    });
    builder.addCase(getMyVehicles.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
    // Pending vehicles
    builder.addCase(getPendingVehicles.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getPendingVehicles.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.pendingVehicles = payload.data?.vehicles || payload.vehicles || [];
    });
    builder.addCase(getPendingVehicles.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
    // Approve vehicle
    builder.addCase(approveVehicle.fulfilled, (state, { payload }) => {
      const updated = payload.data?.vehicle || payload.vehicle || payload;
      state.pendingVehicles = state.pendingVehicles.filter(
        (v) => v._id !== updated._id
      );
    });
  },
});

export const { clearVehicle, clearVehicleError } = vehicleSlice.actions;
export default vehicleSlice.reducer;
