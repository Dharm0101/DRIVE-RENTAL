import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getMyVehicles } from '../../redux/slices/vehicleSlice';
import { getOwnerBookings } from '../../redux/slices/bookingSlice';
import Spinner from '../../components/common/Spinner';
import { FiTruck, FiClipboard, FiDollarSign, FiStar } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const OwnerDashboard = () => {
  const dispatch = useDispatch();
  const { myVehicles, loading: vehiclesLoading } = useSelector((state) => state.vehicle);
  const { ownerBookings, loading: bookingsLoading } = useSelector((state) => state.booking);

  useEffect(() => {
    dispatch(getMyVehicles());
    dispatch(getOwnerBookings());
  }, [dispatch]);

  const loading = vehiclesLoading || bookingsLoading;

  if (loading && myVehicles.length === 0 && ownerBookings.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const totalVehicles = myVehicles.length;
  const pendingRequests = ownerBookings.filter(b => b.status === 'pending').length;
  const totalBookings = ownerBookings.length;
  
  // Calculate total earnings from completed/paid bookings
  const totalEarnings = ownerBookings
    .filter(b => b.status === 'completed' || b.status === 'confirmed')
    .reduce((sum, b) => sum + (b.totalAmount || 0), 0);

  const avgRating = totalVehicles > 0 
    ? (myVehicles.reduce((sum, v) => sum + (v.rating || 0), 0) / totalVehicles).toFixed(1)
    : '0.0';

  const recentBookings = [...ownerBookings]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const statCards = [
    {
      title: 'Total Vehicles',
      value: totalVehicles,
      icon: <FiTruck className="w-6 h-6 text-purple-500" />,
      bg: 'bg-purple-500/10',
      border: 'border-purple-500/20',
      link: '/owner/vehicles'
    },
    {
      title: 'Total Bookings',
      value: totalBookings,
      icon: <FiClipboard className="w-6 h-6 text-blue-500" />,
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/20',
      link: '/owner/bookings'
    },
    {
      title: 'Total Earnings',
      value: `₹${totalEarnings.toLocaleString()}`,
      icon: <FiDollarSign className="w-6 h-6 text-green-500" />,
      bg: 'bg-green-500/10',
      border: 'border-green-500/20',
      link: '/owner/bookings'
    },
    {
      title: 'Avg Rating',
      value: avgRating,
      icon: <FiStar className="w-6 h-6 text-amber-500" />,
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20',
      link: '/owner/reviews'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Owner Dashboard</h1>
        <p className="text-sm text-gray-500">Overview of your vehicles and bookings</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, idx) => (
          <Link key={idx} to={stat.link}>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-gray-300 hover:shadow-lg transition-all h-full shadow-sm group">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${stat.bg} ${stat.border} group-hover:scale-110 transition-transform`}>
                  {stat.icon}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Booking Requests</h2>
            <Link to="/owner/bookings" className="text-sm text-primary-600 hover:text-primary-700 font-medium">View All</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 font-medium rounded-tl-lg">Customer</th>
                  <th className="px-4 py-3 font-medium">Vehicle</th>
                  <th className="px-4 py-3 font-medium">Amount</th>
                  <th className="px-4 py-3 font-medium rounded-tr-lg">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentBookings.map((booking) => (
                  <tr key={booking._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-gray-900 font-medium">{booking.customer?.name}</td>
                    <td className="px-4 py-3 text-gray-600">{booking.vehicle?.title}</td>
                    <td className="px-4 py-3 font-medium text-gray-900">₹{booking.totalAmount?.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${
                        booking.status === 'completed' ? 'bg-slate-50 text-slate-700 border-slate-200' :
                        booking.status === 'confirmed' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                        booking.status === 'active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                        booking.status === 'cancelled' ? 'bg-red-50 text-red-700 border-red-200' :
                        'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                        {booking.status?.charAt(0).toUpperCase() + booking.status?.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
                {!recentBookings.length && (
                  <tr>
                    <td colSpan="4" className="px-4 py-8 text-center text-gray-500">No recent bookings</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-1 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link to="/owner/vehicles/new" className="flex items-center justify-between p-4 rounded-xl bg-primary-50 border border-primary-100 hover:bg-primary-100 transition-colors group">
              <span className="font-medium text-primary-700">Add New Vehicle</span>
            </Link>
            <Link to="/owner/bookings" className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-colors group">
              <span className="font-medium text-gray-900">Review Pending Requests</span>
              {pendingRequests > 0 && (
                <span className="bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded-lg">{pendingRequests}</span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;
