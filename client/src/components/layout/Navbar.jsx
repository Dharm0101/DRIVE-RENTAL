import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiHome,
  FiSearch,
  FiLogOut,
  FiMenu,
  FiX,
  FiChevronDown,
  FiGrid,
  FiTruck,
  FiCalendar,
  FiHeart,
  FiShield,
  FiSettings,
  FiInfo,
  FiMail,
  FiUsers,
  FiBarChart2,
  FiCreditCard,
  FiPlus,
  FiDollarSign,
  FiStar,
  FiUser,
} from 'react-icons/fi';
import useAuth from '../../hooks/useAuth';
import { logout } from '../../redux/slices/authSlice';
import NotificationDropdown from '../common/NotificationDropdown';

const adminItems = [
  { icon: FiGrid, label: 'Dashboard', path: '/admin' },
  { icon: FiUsers, label: 'Users', path: '/admin/users' },
  { icon: FiTruck, label: 'Vehicles', path: '/admin/listings' },
  { icon: FiBarChart2, label: 'Analytics', path: '/admin/analytics' },
  { icon: FiCalendar, label: 'Bookings', path: '/admin/bookings' },
  { icon: FiCreditCard, label: 'Payments', path: '/admin/payments' },
];

const ownerItems = [
  { icon: FiGrid, label: 'Dashboard', path: '/owner' },
  { icon: FiPlus, label: 'Add Vehicle', path: '/owner/vehicles/new' },
  { icon: FiTruck, label: 'My Vehicles', path: '/owner/vehicles' },
  { icon: FiCalendar, label: 'Bookings', path: '/owner/bookings' },
  { icon: FiDollarSign, label: 'Earnings', path: '/owner/earnings' },
  { icon: FiStar, label: 'Reviews', path: '/owner/reviews' },
  { icon: FiUser, label: 'Profile', path: '/profile' },
];

const customerItems = [
  { icon: FiGrid, label: 'Dashboard', path: '/customer' },
  { icon: FiCalendar, label: 'My Bookings', path: '/customer/my-bookings' },
  { icon: FiHeart, label: 'Favorites', path: '/customer/wishlist' },
  { icon: FiUsers, label: 'Favorite Owners', path: '/customer/favorite-owners' },
  { icon: FiStar, label: 'Reviews', path: '/customer/reviews' },
  { icon: FiUser, label: 'Profile', path: '/profile' },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const profileRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { user, isAuthenticated, isAdmin, isOwner } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const getDashboardPath = () => {
    if (isAdmin) return '/admin';
    if (isOwner) return '/owner';
    return '/customer';
  };

  const navLinks = [
    { label: 'Home', path: '/', icon: FiHome },
    { label: 'Vehicles', path: '/vehicles', icon: FiSearch },
    { label: 'About', path: '/about', icon: FiInfo },
    { label: 'Contact', path: '/contact', icon: FiMail },
  ];

  if (isAuthenticated) {
    navLinks.push({ label: 'Dashboard', path: getDashboardPath(), icon: FiGrid });
  }

  const getDashboardItems = () => {
    if (!user) return [];
    if (user.role === 'admin') return adminItems;
    if (user.role === 'owner') return ownerItems;
    return customerItems;
  };

  const isDashboardRoute =
    location.pathname.startsWith('/customer') ||
    location.pathname.startsWith('/owner') ||
    location.pathname.startsWith('/admin') ||
    location.pathname === '/profile';

  return (
    <>
      <nav
        className="relative z-50 mx-auto my-4 w-[calc(100%-2rem)] max-w-7xl rounded-full border border-neutral-200 bg-white/80 shadow-md shadow-neutral-100 px-6 backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center shadow-sm">
                <FiTruck className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">DriveHub</span>
            </Link>

            {/* Center nav links (desktop) */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    location.pathname === link.path
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-slate-650 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <link.icon className="w-4 h-4" />
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right section */}
            <div className="flex items-center gap-2">
              {isAuthenticated ? (
                <>
                  {/* Notifications */}
                  <NotificationDropdown />

                  {/* Profile dropdown */}
                  <div className="relative" ref={profileRef}>
                    <button
                      onClick={() => setProfileOpen(!profileOpen)}
                      className="flex items-center gap-2 p-1.5 rounded-full hover:bg-slate-100 transition-all"
                    >
                      <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-sm font-bold shadow-sm overflow-hidden shrink-0">
                        {user?.avatar?.url || (typeof user?.avatar === 'string' && user?.avatar) ? (
                          <img
                            src={user.avatar?.url || user.avatar}
                            alt={user.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          user?.name?.charAt(0)?.toUpperCase() || 'U'
                        )}
                      </div>
                      <span className="hidden sm:block text-sm text-slate-700 max-w-[100px] truncate font-medium">
                        {user?.name}
                      </span>
                      <FiChevronDown
                        className={`w-4 h-4 text-gray-400 transition-transform ${
                          profileOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {profileOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 top-full mt-2 w-56 bg-white border border-neutral-200 rounded-2xl shadow-lg shadow-neutral-100 overflow-hidden"
                        >
                          <div className="px-4 py-3 border-b border-neutral-200 bg-neutral-50">
                            <p className="text-sm font-medium text-slate-900 truncate">
                              {user?.name}
                            </p>
                            <p className="text-xs text-slate-500 truncate">
                              {user?.email}
                            </p>
                          </div>
                          <div className="py-1">
                            <Link
                              to={getDashboardPath()}
                              className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-650 hover:text-primary-700 hover:bg-primary-50 transition-colors"
                            >
                              <FiGrid className="w-4 h-4" />
                              Dashboard
                            </Link>
                            <Link
                              to="/profile"
                              className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-650 hover:text-primary-700 hover:bg-primary-50 transition-colors"
                            >
                              <FiSettings className="w-4 h-4" />
                              Profile Settings
                            </Link>
                            {!isAdmin && !isOwner && (
                              <>
                                <Link
                                  to="/customer/my-bookings"
                                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-650 hover:text-primary-700 hover:bg-primary-50 transition-colors"
                                >
                                  <FiCalendar className="w-4 h-4" />
                                  My Bookings
                                </Link>
                                <Link
                                  to="/customer/wishlist"
                                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-650 hover:text-primary-700 hover:bg-primary-50 transition-colors"
                                >
                                  <FiHeart className="w-4 h-4" />
                                  Wishlist
                                </Link>
                              </>
                            )}
                          </div>
                          <div className="border-t border-neutral-200 py-1">
                            <button
                              onClick={handleLogout}
                              className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                            >
                              <FiLogOut className="w-4 h-4" />
                              Logout
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </>
              ) : (
                <div className="hidden md:flex items-center gap-3">
                  <Link
                    to="/login"
                    className="px-4 py-2 text-sm font-medium text-slate-650 hover:text-slate-900 transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-full transition-all shadow-sm hover:shadow-md"
                  >
                    Register
                  </Link>
                </div>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-full text-slate-650 hover:text-slate-900 hover:bg-slate-100 transition-all"
              >
                {mobileOpen ? (
                  <FiX className="w-5 h-5" />
                ) : (
                  <FiMenu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Dynamic sub-navbar for dashboard subpages on desktop */}
      {isAuthenticated && isDashboardRoute && (
        <div className="hidden md:block mx-auto mt-2 mb-4 w-[calc(100%-4rem)] max-w-5xl rounded-full border border-neutral-200 bg-white/90 backdrop-blur-md shadow-md transition-all duration-300">
          <div className="px-6 sm:px-8">
            <div className="flex items-center justify-center gap-2 overflow-x-auto scrollbar-none py-1.5">
              {getDashboardItems().map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                      isActive
                        ? 'bg-primary-600 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <link.icon className="w-3.5 h-3.5" />
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 w-72 h-full bg-[#fcfcf9] border-l border-neutral-200 z-50 md:hidden overflow-y-auto shadow-2xl"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-lg font-bold text-slate-900">Menu</span>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-neutral-100"
                  >
                    <FiX className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-1">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`flex items-center gap-3 px-4 py-3 rounded-full text-sm font-medium transition-all ${
                        location.pathname === link.path
                          ? 'bg-primary-50 text-primary-700'
                          : 'text-slate-650 hover:text-slate-900 hover:bg-slate-100'
                      }`}
                    >
                      <link.icon className="w-5 h-5" />
                      {link.label}
                    </Link>
                  ))}
                </div>

                {/* Dashboard Options in Mobile Drawer */}
                {isAuthenticated && (
                  <div className="mt-6 pt-6 border-t border-neutral-200">
                    <h3 className="px-4 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Dashboard Navigation
                    </h3>
                    <div className="space-y-1">
                      {getDashboardItems().map((link) => {
                        const isActive = location.pathname === link.path;
                        return (
                          <Link
                            key={link.path}
                            to={link.path}
                            className={`flex items-center gap-3 px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                              isActive
                                ? 'bg-primary-50 text-primary-700'
                                : 'text-slate-650 hover:text-slate-900 hover:bg-slate-100'
                            }`}
                          >
                            <link.icon className="w-5 h-5 text-gray-400" />
                            {link.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}

                {!isAuthenticated && (
                  <div className="mt-8 space-y-3">
                    <Link
                      to="/login"
                      className="flex items-center justify-center w-full px-4 py-3 border border-neutral-200 text-slate-600 text-sm font-semibold rounded-full hover:bg-slate-100 transition-all shadow-sm"
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className="flex items-center justify-center w-full px-4 py-3 bg-primary-600 text-white text-sm font-semibold rounded-full hover:bg-primary-700 transition-all shadow-sm hover:shadow-md"
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
