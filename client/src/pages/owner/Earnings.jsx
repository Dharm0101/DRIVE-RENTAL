import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiDollarSign, FiTrendingUp, FiCalendar, FiCreditCard } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { getOwnerBookings } from '../../redux/slices/bookingSlice';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

const Earnings = () => {
  const dispatch = useDispatch();
  const { ownerBookings } = useSelector((state) => state.booking);
  const [period, setPeriod] = useState('6months');

  useEffect(() => {
    dispatch(getOwnerBookings());
  }, [dispatch]);

  // Calculate earnings from completed bookings
  const completedBookings = ownerBookings.filter((b) => b.status === 'completed' && b.paymentStatus === 'paid');
  const totalEarnings = completedBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
  const thisMonthEarnings = completedBookings
    .filter((b) => {
      const d = new Date(b.createdAt);
      const now = new Date();
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    })
    .reduce((sum, b) => sum + (b.totalAmount || 0), 0);

  // Generate monthly chart data
  const getMonthlyData = () => {
    const months = [];
    const now = new Date();
    const count = period === '12months' ? 12 : 6;
    for (let i = count - 1; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthName = d.toLocaleString('default', { month: 'short' });
      const year = d.getFullYear();
      const monthEarnings = completedBookings
        .filter((b) => {
          const bd = new Date(b.createdAt);
          return bd.getMonth() === d.getMonth() && bd.getFullYear() === d.getFullYear();
        })
        .reduce((sum, b) => sum + (b.totalAmount || 0), 0);
      months.push({ name: `${monthName} ${year}`, earnings: monthEarnings });
    }
    return months;
  };

  const chartData = getMonthlyData();

  const stats = [
    { label: 'Total Earnings', value: `₹${totalEarnings.toLocaleString()}`, icon: FiDollarSign, color: 'from-emerald-500 to-green-600' },
    { label: 'This Month', value: `₹${thisMonthEarnings.toLocaleString()}`, icon: FiTrendingUp, color: 'from-blue-500 to-indigo-600' },
    { label: 'Completed Rides', value: completedBookings.length, icon: FiCalendar, color: 'from-purple-500 to-violet-600' },
    { label: 'Avg per Ride', value: `₹${completedBookings.length > 0 ? Math.round(totalEarnings / completedBookings.length).toLocaleString() : 0}`, icon: FiCreditCard, color: 'from-amber-500 to-orange-600' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Earnings</h1>
        <p className="text-gray-500 mt-1">Track your revenue and payment history</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white border border-gray-200 rounded-2xl p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white border border-gray-200 rounded-2xl p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Monthly Earnings</h3>
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="6months">Last 6 Months</option>
            <option value="12months">Last 12 Months</option>
          </select>
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <Tooltip
                contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                formatter={(value) => [`₹${value.toLocaleString()}`, 'Earnings']}
              />
              <Bar dataKey="earnings" fill="#4f46e5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Recent Payments */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white border border-gray-200 rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Payments</h3>
        {completedBookings.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No completed payments yet</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b border-gray-100">
                  <th className="pb-3 font-medium">Vehicle</th>
                  <th className="pb-3 font-medium">Customer</th>
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Amount</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {completedBookings.slice(0, 10).map((booking) => (
                  <tr key={booking._id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3 font-medium text-gray-900">
                      {booking.vehicle?.title || 'Vehicle'}
                    </td>
                    <td className="py-3 text-gray-600">
                      {booking.customer?.name || 'Customer'}
                    </td>
                    <td className="py-3 text-gray-500">
                      {new Date(booking.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 font-semibold text-gray-900">
                      ₹{booking.totalAmount?.toLocaleString()}
                    </td>
                    <td className="py-3">
                      <span className="px-2.5 py-1 text-xs font-medium bg-emerald-50 text-emerald-700 rounded-full">
                        Paid
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Earnings;
