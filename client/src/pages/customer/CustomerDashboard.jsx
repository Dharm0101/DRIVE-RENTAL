import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getMyBookings } from '../../redux/slices/bookingSlice';
import Spinner from '../../components/common/Spinner';
import { FiCalendar, FiClock, FiCheckCircle, FiDollarSign } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const CustomerDashboard = () => {
  const dispatch = useDispatch();
  const { bookings, loading } = useSelector((state) => state.booking);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getMyBookings());
  }, [dispatch]);

  if (loading && bookings.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const upcomingBookings = bookings.filter(b => ['pending', 'confirmed', 'active'].includes(b.status));
  const completedBookings = bookings.filter(b => b.status === 'completed');
  
  const totalBookings = bookings.length;
  const totalUpcoming = upcomingBookings.length;
  const totalCompleted = completedBookings.length;
  
  const totalSpent = completedBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);

  const statCards = [
    {
      title: 'Total Bookings',
      value: totalBookings,
      icon: <FiCalendar className="w-6 h-6 text-blue-500" />,
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/20',
      link: '/customer/my-bookings'
    },
    {
      title: 'Upcoming',
      value: totalUpcoming,
      icon: <FiClock className="w-6 h-6 text-amber-500" />,
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20',
      link: '/customer/my-bookings'
    },
    {
      title: 'Completed',
      value: totalCompleted,
      icon: <FiCheckCircle className="w-6 h-6 text-green-500" />,
      bg: 'bg-green-500/10',
      border: 'border-green-500/20',
      link: '/customer/my-bookings'
    },
    {
      title: 'Total Spent',
      value: `₹${totalSpent.toLocaleString()}`,
      icon: <FiDollarSign className="w-6 h-6 text-purple-500" />,
      bg: 'bg-purple-500/10',
      border: 'border-purple-500/20',
      link: '/customer/payments'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Welcome back, {user?.name?.split(' ')[0]}!</h1>
        <p className="text-sm text-gray-500">Here's an overview of your rentals.</p>
      </div>

      {/* Stats */}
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

      {/* Upcoming Bookings */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Upcoming Bookings</h2>
          <Link to="/customer/my-bookings" className="text-sm font-medium text-primary-600 hover:text-primary-700">
            View All
          </Link>
        </div>
        
        {upcomingBookings.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No upcoming bookings. <Link to="/vehicles" className="text-primary-600 font-medium">Book a vehicle now!</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {upcomingBookings.slice(0, 3).map((booking) => (
              <div key={booking._id} className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors">
                <div className="w-full sm:w-32 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                  <img 
                    src={booking.vehicle?.images?.[0] || 'https://via.placeholder.com/150'} 
                    alt={booking.vehicle?.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 w-full text-left">
                  <h3 className="font-semibold text-gray-900 text-lg mb-1">{booking.vehicle?.title}</h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-600">
                    <p>
                      <span className="font-medium text-gray-900">From:</span> {new Date(booking.startDate).toLocaleDateString()}
                    </p>
                    <p>
                      <span className="font-medium text-gray-900">To:</span> {new Date(booking.endDate).toLocaleDateString()}
                    </p>
                    <p>
                      <span className="font-medium text-gray-900">Total:</span> ₹{booking.totalAmount}
                    </p>
                  </div>
                </div>
                <div className="w-full sm:w-auto">
                  <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold border ${
                    booking.status === 'confirmed' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                    booking.status === 'active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                    'bg-amber-50 text-amber-700 border-amber-200'
                  }`}>
                    {booking.status.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerDashboard;
