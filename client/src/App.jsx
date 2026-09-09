import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/common/ProtectedRoute';
import { loadUser } from './redux/slices/authSlice';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import AdminListings from './pages/admin/AdminListings';
import PlatformAnalytics from './pages/admin/PlatformAnalytics';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import Profile from './pages/auth/Profile';

// Owner Pages
import OwnerDashboard from './pages/owner/OwnerDashboard';
import ManageVehicles from './pages/owner/ManageVehicles';
import AddEditVehicle from './pages/owner/AddEditVehicle';
import OwnerBookings from './pages/owner/OwnerBookings';
import Earnings from './pages/owner/Earnings';

// Customer Pages
import Home from './pages/customer/Home';
import Vehicles from './pages/customer/Vehicles';
import VehicleDetail from './pages/customer/VehicleDetail';
import Checkout from './pages/customer/Checkout';
import MyBookings from './pages/customer/MyBookings';
import Wishlist from './pages/customer/Wishlist';
import FavoriteOwners from './pages/customer/FavoriteOwners';
import CustomerDashboard from './pages/customer/CustomerDashboard';

import NotFound from './pages/common/NotFound';
import AboutUs from './pages/common/AboutUs';
import FAQ from './pages/common/FAQ';
import ContactUs from './pages/common/ContactUs';
import HelpCenter from './pages/common/HelpCenter';
import CancellationPolicy from './pages/common/CancellationPolicy';
import SafetyGuidelines from './pages/common/SafetyGuidelines';
import InsuranceInfo from './pages/common/InsuranceInfo';
import PrivacyPolicy from './pages/common/PrivacyPolicy';
import TermsOfService from './pages/common/TermsOfService';
import CookiePolicy from './pages/common/CookiePolicy';

// Customer Pages
import Payments from './pages/customer/Payments';
import Reviews from './pages/customer/Reviews';

// Owner Pages
import OwnerReviews from './pages/owner/OwnerReviews';

// Admin Pages
import AdminBookings from './pages/admin/AdminBookings';
import AdminPayments from './pages/admin/AdminPayments';

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem('drivehub_token');
    if (token) {
      dispatch(loadUser());
    }
  }, [dispatch]);

  return (
    <BrowserRouter>
      {/* Toast notifications - dark themed */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1e293b',
            color: '#f8fafc',
            borderRadius: '12px',
            border: '1px solid rgba(255,255,255,0.1)',
          },
          success: {
            iconTheme: { primary: '#10b981', secondary: '#fff' },
          },
          error: {
            iconTheme: { primary: '#ef4444', secondary: '#fff' },
          },
        }}
      />

      <Routes>
        {/* Public Routes with MainLayout */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="vehicles" element={<Vehicles />} />
          <Route path="vehicles/:id" element={<VehicleDetail />} />
          
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="forgot-password" element={<ForgotPassword />} />

          {/* Footer Info Routes */}
          <Route path="about" element={<AboutUs />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="contact" element={<ContactUs />} />
          <Route path="help-center" element={<HelpCenter />} />
          <Route path="safety-guidelines" element={<SafetyGuidelines />} />
          <Route path="cancellation-policy" element={<CancellationPolicy />} />
          <Route path="insurance-info" element={<InsuranceInfo />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms" element={<TermsOfService />} />
          <Route path="cookie-policy" element={<CookiePolicy />} />

          {/* Protected Routes (All Roles) */}
          <Route element={<ProtectedRoute />}>
            <Route path="profile" element={<Profile />} />
          </Route>

          {/* Customer Protected Routes (Main Layout) */}
          <Route element={<ProtectedRoute allowedRoles={['customer']} />}>
            <Route path="checkout/:id" element={<Checkout />} />
          </Route>
        </Route>

        {/* Customer Dashboard Routes */}
        <Route path="/customer" element={<ProtectedRoute allowedRoles={['customer']} />}>
          <Route element={<DashboardLayout role="customer" />}>
            <Route index element={<CustomerDashboard />} />
            <Route path="my-bookings" element={<MyBookings />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="favorite-owners" element={<FavoriteOwners />} />
            <Route path="payments" element={<Payments />} />
            <Route path="reviews" element={<Reviews />} />
          </Route>
        </Route>

        {/* Owner Dashboard Routes */}
        <Route path="/owner" element={<ProtectedRoute allowedRoles={['owner']} />}>
          <Route element={<DashboardLayout role="owner" />}>
            <Route index element={<OwnerDashboard />} />
            <Route path="vehicles" element={<ManageVehicles />} />
            <Route path="vehicles/new" element={<AddEditVehicle />} />
            <Route path="vehicles/edit/:id" element={<AddEditVehicle />} />
            <Route path="bookings" element={<OwnerBookings />} />
            <Route path="earnings" element={<Earnings />} />
            <Route path="reviews" element={<OwnerReviews />} />
          </Route>
        </Route>

        {/* Admin Dashboard Routes */}
        <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route element={<DashboardLayout role="admin" />}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<ManageUsers />} />
            <Route path="listings" element={<AdminListings />} />
            <Route path="analytics" element={<PlatformAnalytics />} />
            <Route path="bookings" element={<AdminBookings />} />
            <Route path="payments" element={<AdminPayments />} />
          </Route>
        </Route>

        {/* 404 Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
