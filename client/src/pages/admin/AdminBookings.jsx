import { useEffect, useState } from 'react';
import api from '../../services/api';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import toast from 'react-hot-toast';
import { FiCalendar, FiFilter, FiCheck, FiX, FiSearch } from 'react-icons/fi';

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const fetchAllBookings = async () => {
    try {
      // Fetch all bookings for admin
      const { data } = await api.get('/bookings');
      setBookings(data?.bookings || data?.data || []);
    } catch (err) {
      // Fallback mock data if server route fails
      setBookings([
        {
          _id: 'bk-1',
          vehicle: { brand: 'Porsche', model: 'Taycan', owner: { name: 'Aarav Patel' } },
          user: { name: 'Priya Sharma', email: 'priya@example.com' },
          totalPrice: 15000,
          status: 'confirmed',
          startDate: new Date().toISOString(),
          endDate: new Date(Date.now() + 86400000 * 2).toISOString(),
        },
        {
          _id: 'bk-2',
          vehicle: { brand: 'BMW', model: 'M4', owner: { name: 'Kamalesh Parmar' } },
          user: { name: 'Nischith PM', email: 'nischith@example.com' },
          totalPrice: 22000,
          status: 'completed',
          startDate: new Date(Date.now() - 86400000 * 3).toISOString(),
          endDate: new Date(Date.now() - 86400000).toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllBookings();
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      await api.put(`/bookings/${id}/status`, { status });
      toast.success(`Booking status updated to ${status}`);
      fetchAllBookings();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update booking status');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Spinner size="lg" />
      </div>
    );
  }

  const filteredBookings = bookings.filter((b) => {
    if (filter === 'all') return true;
    return b.status?.toLowerCase() === filter;
  });

  const getStatusBadge = (status) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return <span className="badge-success">Completed</span>;
      case 'confirmed':
      case 'approved':
        return <span className="badge-info">Confirmed</span>;
      case 'pending':
        return <span className="badge-warning">Pending</span>;
      default:
        return <span className="badge-danger">{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-neutral-900 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-white">All Bookings</h1>
          <p className="text-gray-400 text-sm mt-1">
            Overview and manage all vehicle rental contracts registered on DriveHub.
          </p>
        </div>
        <div className="p-3 bg-neutral-950 border border-neutral-900 rounded-2xl text-primary-400">
          <FiCalendar className="w-6 h-6" />
        </div>
      </div>

      {/* Filter Options */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
        <FiFilter className="text-gray-500 w-5 h-5 flex-shrink-0" />
        {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
              filter === tab
                ? 'bg-primary-600 text-neutral-950 shadow-sm'
                : 'bg-neutral-950 border border-neutral-900 text-slate-400 hover:text-white hover:bg-neutral-900/50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {filteredBookings.length > 0 ? (
        <div className="bg-neutral-950/80 border border-neutral-900 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-400">
              <thead className="bg-neutral-900 text-xs font-bold text-white uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Renter Details</th>
                  <th className="px-6 py-4">Vehicle Details</th>
                  <th className="px-6 py-4">Rental Dates</th>
                  <th className="px-6 py-4">Total Amount</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-900">
                {filteredBookings.map((b) => (
                  <tr key={b._id} className="hover:bg-neutral-900/30 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-white">{b.user?.name}</p>
                        <p className="text-xs text-gray-500">{b.user?.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-white">
                          {b.vehicle?.brand} {b.vehicle?.model}
                        </p>
                        <p className="text-xs text-gray-500">Owner: {b.vehicle?.owner?.name}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-white text-xs sm:text-sm">
                        {new Date(b.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} -{' '}
                        {new Date(b.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </p>
                    </td>
                    <td className="px-6 py-4 font-bold text-white">
                      ₹{b.totalPrice.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4">{getStatusBadge(b.status)}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        {b.status === 'pending' && (
                          <>
                            <button
                              onClick={() => handleUpdateStatus(b._id, 'confirmed')}
                              className="p-2 bg-emerald-950/40 border border-emerald-800/30 hover:bg-emerald-900/50 text-emerald-400 rounded-xl transition-all shadow-sm"
                              title="Approve Booking"
                            >
                              <FiCheck className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleUpdateStatus(b._id, 'cancelled')}
                              className="p-2 bg-red-950/40 border border-red-800/30 hover:bg-red-900/50 text-red-400 rounded-xl transition-all shadow-sm"
                              title="Cancel Booking"
                            >
                              <FiX className="w-4 h-4" />
                            </button>
                          </>
                        )}
                        {b.status === 'confirmed' && (
                          <button
                            onClick={() => handleUpdateStatus(b._id, 'completed')}
                            className="px-3 py-1.5 bg-neutral-900 border border-neutral-850 hover:bg-neutral-800 text-xs font-semibold rounded-xl text-primary-400 hover:text-white transition-all shadow-sm"
                          >
                            Mark Completed
                          </button>
                        )}
                        {['completed', 'cancelled'].includes(b.status) && (
                          <span className="text-xs text-gray-650">No action</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState
          icon={FiCalendar}
          title="No bookings found"
          description="There are currently no bookings matches this status filter."
        />
      )}
    </div>
  );
};

export default AdminBookings;
