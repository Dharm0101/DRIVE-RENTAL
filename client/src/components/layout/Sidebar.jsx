import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiGrid,
  FiTruck,
  FiCalendar,
  FiUsers,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiHeart,
  FiCreditCard,
  FiStar,
  FiUser,
  FiDollarSign,
  FiPlus,
  FiBarChart2,
  FiHome
} from 'react-icons/fi';

const adminItems = [
  { icon: FiHome, label: 'Home', path: '/' },
  { icon: FiGrid, label: 'Dashboard', path: '/admin' },
  { icon: FiUsers, label: 'Users', path: '/admin/users' },
  { icon: FiTruck, label: 'Vehicles', path: '/admin/listings' },
  { icon: FiBarChart2, label: 'Analytics', path: '/admin/analytics' },
  { icon: FiCalendar, label: 'Bookings', path: '/admin/bookings' },
  { icon: FiCreditCard, label: 'Payments', path: '/admin/payments' },
];

const ownerItems = [
  { icon: FiHome, label: 'Home', path: '/' },
  { icon: FiGrid, label: 'Dashboard', path: '/owner' },
  { icon: FiPlus, label: 'Add Vehicle', path: '/owner/vehicles/new' },
  { icon: FiTruck, label: 'My Vehicles', path: '/owner/vehicles' },
  { icon: FiCalendar, label: 'Bookings', path: '/owner/bookings' },
  { icon: FiDollarSign, label: 'Earnings', path: '/owner/earnings' },
  { icon: FiStar, label: 'Reviews', path: '/owner/reviews' },
  { icon: FiUser, label: 'Profile', path: '/profile' },
];

const customerItems = [
  { icon: FiHome, label: 'Home', path: '/' },
  { icon: FiGrid, label: 'Dashboard', path: '/customer' },
  { icon: FiCalendar, label: 'My Bookings', path: '/customer/my-bookings' },
  { icon: FiHeart, label: 'Favorites', path: '/customer/wishlist' },
  { icon: FiUsers, label: 'Favorite Owners', path: '/customer/favorite-owners' },
  { icon: FiCreditCard, label: 'Payments', path: '/customer/payments' },
  { icon: FiStar, label: 'Reviews', path: '/customer/reviews' },
  { icon: FiUser, label: 'Profile', path: '/profile' },
];

const Sidebar = ({ role, isOpen, onToggle }) => {
  const location = useLocation();
  
  let items = [];
  if (role === 'admin') items = adminItems;
  else if (role === 'owner') items = ownerItems;
  else if (role === 'customer') items = customerItems;

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-40 lg:hidden"
            onClick={onToggle}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full z-50 lg:z-30 transition-all duration-300 ${
          isOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-full lg:w-20 lg:translate-x-0'
        }`}
      >
        <div className="h-full bg-slate-900 border-r border-slate-800 flex flex-col shadow-xl">
          {/* Header */}
          <div className="flex items-center justify-between h-16 px-4 border-b border-slate-800">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center flex-shrink-0 shadow-sm">
                <FiTruck className="w-4 h-4 text-white" />
              </div>
              <span
                className={`text-lg font-bold text-white transition-opacity duration-200 ${
                  !isOpen ? 'lg:opacity-0 lg:w-0 lg:overflow-hidden' : ''
                }`}
              >
                DriveHub {role === 'admin' ? 'Admin' : role === 'owner' ? 'Owner' : ''}
              </span>
            </Link>
            <button
              onClick={onToggle}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all lg:hidden"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Items */}
          <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
            {items.map((item) => {
              const isActive = location.pathname === item.path || (location.pathname === '/' && item.path === '/customer');
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                    isActive
                      ? 'bg-primary-600 text-white'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                  title={item.label}
                >
                  <item.icon
                    className={`w-5 h-5 flex-shrink-0 ${
                      isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'
                    }`}
                  />
                  <span
                    className={`whitespace-nowrap transition-opacity duration-200 ${
                      !isOpen ? 'lg:opacity-0 lg:w-0 lg:overflow-hidden' : ''
                    }`}
                  >
                    {item.label}
                  </span>
                  {isActive && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Collapse toggle (desktop only) */}
          <div className="hidden lg:flex items-center justify-center py-4 border-t border-slate-800">
            <button
              onClick={onToggle}
              className="p-2 rounded-lg text-slate-500 hover:text-white hover:bg-slate-800 transition-all"
            >
              {isOpen ? (
                <FiChevronLeft className="w-5 h-5" />
              ) : (
                <FiChevronRight className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
