import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getDashboardStats } from '../../redux/slices/adminSlice';
import Spinner from '../../components/common/Spinner';
import { FiUsers, FiTruck, FiCalendar, FiDollarSign, FiAlertCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const BOOKING_COLORS = {
  pending: '#f59e0b',
  confirmed: '#3b82f6',
  active: '#10b981',
  completed: '#64748b',
  cancelled: '#ef4444',
};

const mockRevenueData = [
  { name: 'Jan', revenue: 40000 },
  { name: 'Feb', revenue: 30000 },
  { name: 'Mar', revenue: 55000 },
  { name: 'Apr', revenue: 45000 },
  { name: 'May', revenue: 70000 },
  { name: 'Jun', revenue: 85000 },
  { name: 'Jul', revenue: 120000 },
];

/* Animated counter */
const AnimatedCounter = ({ value, prefix = '', suffix = '' }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (typeof value !== 'number' || value === 0) { setCount(value || 0); return; }
    let start = 0;
    const step = value / (1500 / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { setCount(value); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [value]);
  return <>{prefix}{typeof count === 'number' ? count.toLocaleString() : count}{suffix}</>;
};

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { stats, loading, error } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(getDashboardStats());
  }, [dispatch]);

  // Show spinner only while loading, not when we have error
  if (loading && !stats) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  // Show error if no stats and we have error
  if (error && !stats) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <FiAlertCircle className="w-12 h-12 text-red-400" />
        <p className="text-red-500 text-lg">{error}</p>
        <button
          onClick={() => dispatch(getDashboardStats())}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  // Safe defaults when stats haven't loaded yet
  const users = stats?.users || {};
  const vehicles = stats?.vehicles || {};
  const bookings = stats?.bookings || {};
  const totalRevenue = stats?.totalRevenue || 0;
  const recentBookings = stats?.recentBookings || [];
  const monthlyRevenue = stats?.monthlyRevenue || [];

  const totalUsers = Object.values(users).reduce((a, b) => a + b, 0);
  const totalVehicles = Object.values(vehicles).reduce((a, b) => a + b, 0);
  const totalBookings = Object.values(bookings).reduce((a, b) => a + b, 0);

  // Prepare booking status pie chart data
  const bookingPieData = Object.entries(bookings)
    .filter(([key]) => key !== 'unknown')
    .map(([key, value]) => ({
      name: key.charAt(0).toUpperCase() + key.slice(1),
      value,
      color: BOOKING_COLORS[key] || '#94a3b8',
    }));

  // Format monthly revenue for chart
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const revenueChartData = monthlyRevenue.length > 0
    ? monthlyRevenue.map((item) => ({
        name: monthNames[(item._id?.month || 1) - 1],
        revenue: item.revenue || 0,
      }))
    : mockRevenueData;

  const statCards = [
    {
      title: 'Total Users',
      value: totalUsers,
      sub: `${users.customer || 0} Customers · ${users.owner || 0} Owners`,
      icon: FiUsers,
      gradient: 'from-blue-500 to-indigo-600',
      link: '/admin/users',
    },
    {
      title: 'Total Vehicles',
      value: totalVehicles,
      sub: `${vehicles.pending || 0} Pending Approval`,
      icon: FiTruck,
      gradient: 'from-purple-500 to-violet-600',
      link: '/admin/listings',
    },
    {
      title: 'Total Bookings',
      value: totalBookings,
      sub: `${bookings.active || 0} Active · ${bookings.confirmed || 0} Confirmed`,
      icon: FiCalendar,
      gradient: 'from-amber-500 to-orange-600',
      link: '/admin/bookings',
    },
    {
      title: 'Total Revenue',
      value: totalRevenue,
      isRevenue: true,
      icon: FiDollarSign,
      gradient: 'from-emerald-500 to-green-600',
      link: '/admin/analytics',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Admin Dashboard</h1>
        <p className="text-sm text-gray-500">Overview of platform metrics and activities</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Link to={stat.link}>
              <div className="bg-white border border-gray-200 rounded-2xl p-5 hover:border-gray-300 hover:shadow-lg transition-all shadow-sm group">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-r ${stat.gradient} flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm`}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <p className="text-sm font-medium text-gray-500 mb-1">{stat.title}</p>
                <h3 className="text-2xl font-bold text-gray-900">
                  {stat.isRevenue ? (
                    <AnimatedCounter value={stat.value} prefix="₹" />
                  ) : (
                    <AnimatedCounter value={stat.value} />
                  )}
                </h3>
                {stat.sub && <p className="text-xs text-gray-400 mt-1.5">{stat.sub}</p>}
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Revenue Overview</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueChartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={(v) => `₹${v / 1000}k`} />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']}
                />
                <Line type="monotone" dataKey="revenue" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6, fill: '#4f46e5' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Booking Status Pie */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Booking Status</h2>
          {bookingPieData.length > 0 ? (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={bookingPieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                    {bookingPieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
                  <Legend verticalAlign="bottom" iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-400">
              No booking data yet
            </div>
          )}
        </motion.div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Bookings Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Bookings</h2>
            <Link to="/admin/bookings" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              View All
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-gray-500 border-b border-gray-100">
                <tr>
                  <th className="px-4 py-3 font-medium">Customer</th>
                  <th className="px-4 py-3 font-medium">Vehicle</th>
                  <th className="px-4 py-3 font-medium">Amount</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentBookings.length > 0 ? (
                  recentBookings.slice(0, 5).map((booking) => (
                    <tr key={booking._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-gray-900 font-medium">{booking.customer?.name || 'N/A'}</td>
                      <td className="px-4 py-3 text-gray-600">{booking.vehicle?.title || 'N/A'}</td>
                      <td className="px-4 py-3 font-medium text-gray-900">₹{(booking.totalAmount || 0).toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <span
                          className="px-2.5 py-1 rounded-full text-xs font-semibold"
                          style={{
                            backgroundColor: `${BOOKING_COLORS[booking.status] || '#94a3b8'}15`,
                            color: BOOKING_COLORS[booking.status] || '#94a3b8',
                          }}
                        >
                          {booking.status?.charAt(0).toUpperCase() + booking.status?.slice(1)}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-4 py-8 text-center text-gray-400">
                      No bookings yet. They'll show up here once customers start booking.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link
              to="/admin/listings"
              className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center">
                  <FiTruck className="w-4 h-4 text-amber-600" />
                </div>
                <span className="font-medium text-gray-900 text-sm">Pending Vehicles</span>
              </div>
              <span className="bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                {vehicles.pending || 0}
              </span>
            </Link>
            <Link
              to="/admin/users"
              className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center">
                  <FiUsers className="w-4 h-4 text-blue-600" />
                </div>
                <span className="font-medium text-gray-900 text-sm">Manage Users</span>
              </div>
              <span className="bg-blue-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                {totalUsers}
              </span>
            </Link>
            <Link
              to="/admin/analytics"
              className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <FiDollarSign className="w-4 h-4 text-emerald-600" />
                </div>
                <span className="font-medium text-gray-900 text-sm">View Analytics</span>
              </div>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;
