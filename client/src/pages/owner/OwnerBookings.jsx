import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  getOwnerBookings, 
  confirmBooking, 
  cancelBooking, 
  completeBooking 
} from '../../redux/slices/bookingSlice';
import toast from 'react-hot-toast';
import BookingCard from '../../components/booking/BookingCard';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import { FiClipboard } from 'react-icons/fi';

const OwnerBookings = () => {
  const dispatch = useDispatch();
  const { ownerBookings, loading } = useSelector((state) => state.booking);

  useEffect(() => {
    dispatch(getOwnerBookings());
  }, [dispatch]);

  const handleConfirm = async (id) => {
    try {
      await dispatch(confirmBooking(id)).unwrap();
      toast.success('Booking confirmed successfully');
    } catch (err) {
      toast.error(err || 'Failed to confirm booking');
    }
  };

  const handleCancel = async (id) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await dispatch(cancelBooking(id)).unwrap();
        toast.success('Booking cancelled successfully');
      } catch (err) {
        toast.error(err || 'Failed to cancel booking');
      }
    }
  };

  const handleComplete = async (id) => {
    if (window.confirm('Are you sure you want to mark this booking as completed?')) {
      try {
        await dispatch(completeBooking(id)).unwrap();
        toast.success('Booking marked as completed');
      } catch (err) {
        toast.error(err || 'Failed to complete booking');
      }
    }
  };

  if (loading && ownerBookings.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <Spinner size="lg" />
      </div>
    );
  }

  const pendingBookings = ownerBookings.filter(b => b.status === 'pending');
  const activeBookings = ownerBookings.filter(b => ['confirmed', 'active'].includes(b.status));
  const pastBookings = ownerBookings.filter(b => ['completed', 'cancelled'].includes(b.status));

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-white/60 backdrop-blur-md p-6 rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl shadow-lg shadow-primary-500/30">
            <FiClipboard className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Manage Bookings</h1>
            <p className="text-sm text-gray-500 font-medium mt-1">View and manage bookings for your vehicles</p>
          </div>
        </div>
      </div>

      {ownerBookings.length === 0 ? (
        <div className="pt-8">
          <EmptyState
            title="No bookings yet"
            description="You don't have any bookings for your vehicles at the moment."
          />
        </div>
      ) : (
        <div className="space-y-10">
          {/* Pending Requests */}
          {pendingBookings.length > 0 && (
            <div className="bg-white/80 backdrop-blur-xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-3xl p-6 sm:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-3">Pending Requests</h2>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {pendingBookings.map((booking) => (
                  <BookingCard
                    key={booking._id}
                    booking={booking}
                    onConfirm={handleConfirm}
                    onCancel={handleCancel}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Active Bookings */}
          {activeBookings.length > 0 && (
            <div className="bg-white/80 backdrop-blur-xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-3xl p-6 sm:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-3">Active & Confirmed</h2>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {activeBookings.map((booking) => (
                  <BookingCard
                    key={booking._id}
                    booking={booking}
                    onComplete={handleComplete}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Past Bookings */}
          {pastBookings.length > 0 && (
            <div className="bg-white/80 backdrop-blur-xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-3xl p-6 sm:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-3">History</h2>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {pastBookings.map((booking) => (
                  <BookingCard
                    key={booking._id}
                    booking={booking}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default OwnerBookings;
