import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import vehicleReducer from './slices/vehicleSlice';
import bookingReducer from './slices/bookingSlice';
import reviewReducer from './slices/reviewSlice';
import wishlistReducer from './slices/wishlistSlice';
import notificationReducer from './slices/notificationSlice';
import adminReducer from './slices/adminSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    vehicle: vehicleReducer,
    booking: bookingReducer,
    review: reviewReducer,
    wishlist: wishlistReducer,
    notification: notificationReducer,
    admin: adminReducer,
  },
});

export default store;
