import { motion } from 'framer-motion';
import { FiCalendar, FiClock } from 'react-icons/fi';
import Button from '../common/Button';

const statusConfig = {
  pending: { bg: 'bg-amber-50', text: 'text-amber-600', label: 'Pending' },
  confirmed: { bg: 'bg-blue-50', text: 'text-blue-600', label: 'Confirmed' },
  active: { bg: 'bg-emerald-50', text: 'text-emerald-600', label: 'Active' },
  completed: { bg: 'bg-gray-100', text: 'text-gray-600', label: 'Completed' },
  cancelled: { bg: 'bg-red-50', text: 'text-red-600', label: 'Cancelled' },
};

const BookingCard = ({ booking, onCancel, onComplete, onConfirm, onExtend, showActions = true }) => {
  const vehicle = booking.vehicle || {};
  const status = statusConfig[booking.status] || statusConfig.pending;
  const image =
    vehicle.images?.[0]?.url ||
    vehicle.images?.[0] ||
    'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=300&q=80';

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const days =
    booking.totalDays ||
    Math.ceil(
      (new Date(booking.endDate) - new Date(booking.startDate)) /
        (1000 * 60 * 60 * 24)
    ) ||
    1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-gray-200 rounded-2xl p-4 hover:shadow-md hover:border-gray-300 transition-all shadow-sm"
    >
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Image */}
        <div className="w-full sm:w-32 h-24 rounded-xl overflow-hidden flex-shrink-0">
          <img
            src={image}
            alt={vehicle.title || 'Vehicle'}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-gray-900 truncate">
              {vehicle.title || 'Vehicle'}
            </h3>
            <span
              className={`px-3 py-1 text-xs font-semibold rounded-full flex-shrink-0 ${status.bg} ${status.text}`}
            >
              {status.label}
            </span>
          </div>

          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <FiCalendar className="w-3.5 h-3.5" />
              {formatDate(booking.startDate)} → {formatDate(booking.endDate)}
            </span>
          </div>

          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1.5 text-gray-500">
              <FiClock className="w-3.5 h-3.5" />
              {days} day{days > 1 ? 's' : ''}
            </span>
            <span className="font-semibold text-gray-900">
              ₹{(booking.totalAmount || booking.totalPrice || 0).toLocaleString()}
            </span>
          </div>

          {/* Actions */}
          {showActions && (
            <div className="flex items-center gap-2 pt-1">
              {booking.status === 'pending' && onCancel && (
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => onCancel(booking._id)}
                >
                  Cancel
                </Button>
              )}
              {booking.status === 'pending' && onConfirm && (
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => onConfirm(booking._id)}
                >
                  Confirm
                </Button>
              )}
              {booking.status === 'active' && onComplete && (
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => onComplete(booking._id)}
                >
                  Complete
                </Button>
              )}
              {['confirmed', 'active'].includes(booking.status) && onExtend && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onExtend(booking)}
                >
                  Extend
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default BookingCard;
