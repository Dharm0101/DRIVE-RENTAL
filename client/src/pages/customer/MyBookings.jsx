import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getMyBookings, cancelBooking, extendBooking } from '../../redux/slices/bookingSlice';
import toast from 'react-hot-toast';
import BookingCard from '../../components/booking/BookingCard';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import { FiCalendar, FiX } from 'react-icons/fi';
import Button from '../../components/common/Button';

const MyBookings = () => {
  const dispatch = useDispatch();
  const { bookings, loading } = useSelector((state) => state.booking);
  const [activeTab, setActiveTab] = useState('upcoming');
  const [extendModal, setExtendModal] = useState({ isOpen: false, booking: null, newDate: '' });

  useEffect(() => {
    dispatch(getMyBookings());
  }, [dispatch]);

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

  const openExtendModal = (booking) => {
    const minDate = new Date(booking.endDate);
    minDate.setDate(minDate.getDate() + 1);
    const minDateStr = minDate.toISOString().split('T')[0];
    setExtendModal({ isOpen: true, booking, newDate: minDateStr });
  };

  const closeExtendModal = () => {
    setExtendModal({ isOpen: false, booking: null, newDate: '' });
  };

  const handleExtend = async () => {
    if (!extendModal.newDate) return toast.error('Please select a new date');
    try {
      await dispatch(extendBooking({ 
        id: extendModal.booking._id, 
        newEndDate: extendModal.newDate 
      })).unwrap();
      toast.success('Booking extended successfully');
      closeExtendModal();
    } catch (err) {
      toast.error(err || 'Failed to extend booking');
    }
  };

  if (loading && bookings.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <Spinner size="lg" />
      </div>
    );
  }

  const upcomingBookings = bookings.filter(b => ['pending', 'confirmed', 'active'].includes(b.status));
  const completedBookings = bookings.filter(b => b.status === 'completed');
  const cancelledBookings = bookings.filter(b => b.status === 'cancelled');

  const tabs = [
    { id: 'upcoming', label: 'Upcoming', count: upcomingBookings.length },
    { id: 'completed', label: 'Completed', count: completedBookings.length },
    { id: 'cancelled', label: 'Cancelled', count: cancelledBookings.length },
  ];

  const renderBookingsList = () => {
    let listToRender = [];
    if (activeTab === 'upcoming') listToRender = upcomingBookings;
    else if (activeTab === 'completed') listToRender = completedBookings;
    else if (activeTab === 'cancelled') listToRender = cancelledBookings;

    if (listToRender.length === 0) {
      return (
        <div className="py-12 text-center text-gray-500 bg-white border border-gray-200 rounded-2xl shadow-sm">
          No {activeTab} bookings found.
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 gap-4">
        {listToRender.map((booking) => (
          <BookingCard
            key={booking._id}
            booking={booking}
            onCancel={handleCancel}
            onExtend={openExtendModal}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center border border-primary-500/20 text-primary-600">
          <FiCalendar className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">My Bookings</h1>
          <p className="text-sm text-gray-500">View and manage your vehicle rentals</p>
        </div>
      </div>

      {bookings.length === 0 ? (
        <EmptyState
          title="No bookings found"
          description="You haven't rented any vehicles yet. Explore our collection to find your next ride."
          actionLabel="Explore Vehicles"
          onAction={() => window.location.href = '/vehicles'}
        />
      ) : (
        <div className="space-y-6">
          {/* Tabs */}
          <div className="flex space-x-1 bg-gray-100/50 p-1 rounded-xl w-full sm:w-fit border border-gray-200 shadow-sm">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 sm:flex-none px-6 py-2.5 text-sm font-medium rounded-lg transition-all flex items-center justify-center gap-2 ${
                  activeTab === tab.id
                    ? 'bg-white text-gray-900 shadow-sm border border-gray-200/50'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50'
                }`}
              >
                {tab.label}
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  activeTab === tab.id ? 'bg-primary-50 text-primary-700' : 'bg-gray-200 text-gray-600'
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* List */}
          <div>
            {renderBookingsList()}
          </div>
        </div>
      )}

      {/* Extend Modal */}
      {extendModal.isOpen && extendModal.booking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">Extend Booking</h3>
              <button onClick={closeExtendModal} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                <FiX className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Current End Date
                </label>
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-gray-700">
                  {new Date(extendModal.booking.endDate).toLocaleDateString('en-IN', {
                    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  New End Date
                </label>
                <input
                  type="date"
                  value={extendModal.newDate}
                  min={new Date(new Date(extendModal.booking.endDate).getTime() + 86400000).toISOString().split('T')[0]}
                  onChange={(e) => setExtendModal({ ...extendModal, newDate: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors"
                />
              </div>

              <div className="p-4 bg-blue-50 text-blue-700 rounded-xl text-sm mt-4">
                Extending your booking will automatically recalculate the pricing.
                If you have already paid, you'll need to pay the remaining balance.
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3 bg-gray-50">
              <Button variant="outline" onClick={closeExtendModal}>Cancel</Button>
              <Button onClick={handleExtend}>Confirm Extension</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBookings;
