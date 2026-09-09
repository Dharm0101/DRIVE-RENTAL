import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { FiUsers, FiTruck, FiCalendar, FiDollarSign } from 'react-icons/fi';
import { getDashboardStats } from '../../redux/slices/adminSlice';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';

const COLORS = ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

// Sample data for charts (will be replaced by real API data)
const sampleUserGrowth = [
  { month: 'Jan', users: 45 }, { month: 'Feb', users: 78 },
  { month: 'Mar', users: 120 }, { month: 'Apr', users: 165 },
  { month: 'May', users: 210 }, { month: 'Jun', users: 280 },
];

const sampleBookings = [
  { month: 'Jan', bookings: 12 }, { month: 'Feb', bookings: 25 },
  { month: 'Mar', bookings: 38 }, { month: 'Apr', bookings: 52 },
  { month: 'May', bookings: 45 }, { month: 'Jun', bookings: 68 },
];

const sampleRevenue = [
  { month: 'Jan', revenue: 25000 }, { month: 'Feb', revenue: 42000 },
  { month: 'Mar', revenue: 58000 }, { month: 'Apr', revenue: 75000 },
  { month: 'May', revenue: 62000 }, { month: 'Jun', revenue: 95000 },
];

const sampleCategories = [
  { name: 'Car', value: 45 }, { name: 'SUV', value: 25 },
  { name: 'Bike', value: 15 }, { name: 'Truck', value: 10 },
  { name: 'Van', value: 5 },
];

const PlatformAnalytics = () => {
  const dispatch = useDispatch();
  const { stats, loading } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(getDashboardStats());
  }, [dispatch]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Platform Analytics</h1>
        <p className="text-gray-500 mt-1">Detailed platform performance metrics and trends</p>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Growth */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white border border-gray-200 rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-1">User Growth</h3>
          <p className="text-sm text-gray-500 mb-4">New user registrations over time</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sampleUserGrowth}>
                <defs>
                  <linearGradient id="userGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="users" stroke="#4f46e5" fill="url(#userGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Bookings per Month */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white border border-gray-200 rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Bookings Trend</h3>
          <p className="text-sm text-gray-500 mb-4">Monthly booking volume</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sampleBookings}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px' }} />
                <Bar dataKey="bookings" fill="#06b6d4" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Revenue Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white border border-gray-200 rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Revenue Trend</h3>
          <p className="text-sm text-gray-500 mb-4">Monthly revenue performance</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stats?.monthlyRevenue?.length > 0 ? stats.monthlyRevenue : sampleRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip
                  contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px' }}
                  formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']}
                />
                <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Category Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white border border-gray-200 rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Vehicle Categories</h3>
          <p className="text-sm text-gray-500 mb-4">Distribution by vehicle type</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sampleCategories}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {sampleCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px' }} />
                <Legend verticalAlign="bottom" iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Top Vehicles Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white border border-gray-200 rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Vehicles</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b border-gray-100">
                <th className="pb-3 font-medium">#</th>
                <th className="pb-3 font-medium">Vehicle</th>
                <th className="pb-3 font-medium">Category</th>
                <th className="pb-3 font-medium">Bookings</th>
                <th className="pb-3 font-medium">Revenue</th>
                <th className="pb-3 font-medium">Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                { name: 'Toyota Fortuner', cat: 'SUV', bookings: 24, revenue: 96000, rating: 4.8 },
                { name: 'Hyundai Creta', cat: 'Car', bookings: 18, revenue: 54000, rating: 4.6 },
                { name: 'Royal Enfield Classic', cat: 'Bike', bookings: 15, revenue: 22500, rating: 4.5 },
                { name: 'Maruti Swift', cat: 'Car', bookings: 12, revenue: 24000, rating: 4.3 },
                { name: 'Tata Nexon EV', cat: 'SUV', bookings: 10, revenue: 40000, rating: 4.7 },
              ].map((v, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3 text-gray-400 font-medium">{i + 1}</td>
                  <td className="py-3 font-medium text-gray-900">{v.name}</td>
                  <td className="py-3">
                    <span className="px-2.5 py-1 text-xs font-medium bg-primary-50 text-primary-700 rounded-full">{v.cat}</span>
                  </td>
                  <td className="py-3 text-gray-600">{v.bookings}</td>
                  <td className="py-3 font-semibold text-gray-900">₹{v.revenue.toLocaleString()}</td>
                  <td className="py-3">
                    <span className="flex items-center gap-1 text-amber-500">
                      ★ {v.rating}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default PlatformAnalytics;
