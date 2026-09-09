import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getMyBookings } from '../../redux/slices/bookingSlice';
import { createReview } from '../../redux/slices/reviewSlice';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import toast from 'react-hot-toast';
import { FiStar, FiMessageSquare, FiTruck, FiCalendar, FiPlus, FiX } from 'react-icons/fi';

const Reviews = () => {
  const dispatch = useDispatch();
  const { bookings, loading } = useSelector((state) => state.booking);
  const [reviewForm, setReviewForm] = useState({ isOpen: false, booking: null, rating: 5, comment: '' });

  useEffect(() => {
    dispatch(getMyBookings());
  }, [dispatch]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!reviewForm.comment.trim()) return toast.error('Please enter a review comment');

    try {
      await dispatch(createReview({
        booking: reviewForm.booking._id,
        vehicleId: reviewForm.booking.vehicle._id,
        rating: reviewForm.rating,
        comment: reviewForm.comment,
      })).unwrap();

      toast.success('Review submitted successfully!');
      setReviewForm({ isOpen: false, booking: null, rating: 5, comment: '' });
      dispatch(getMyBookings()); // reload bookings to update reviewed state
    } catch (err) {
      toast.error(err || 'Failed to submit review');
    }
  };

  if (loading && bookings.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Spinner size="lg" />
      </div>
    );
  }

  // Filter completed bookings that need reviews or have reviews
  const completedBookings = bookings.filter((b) => b.status?.toLowerCase() === 'completed');

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center border border-amber-500/20 text-amber-600">
          <FiStar className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">My Reviews & Ratings</h1>
          <p className="text-sm text-gray-500">
            Rate your experiences and manage vehicle review feedback.
          </p>
        </div>
      </div>

      {completedBookings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {completedBookings.map((booking) => {
            const hasReviewed = booking.isReviewed;
            return (
              <div
                key={booking._id}
                className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4 hover:border-gray-300 hover:shadow-lg transition-all duration-300 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center text-primary-600">
                    <FiTruck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">
                      {booking.vehicle?.brand} {booking.vehicle?.model}
                    </h3>
                    <p className="text-xs text-gray-500">
                      Rented: {new Date(booking.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} - {new Date(booking.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </p>
                  </div>
                </div>

                {hasReviewed ? (
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 space-y-2">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <FiStar
                          key={i}
                          className={`w-4 h-4 ${
                            i < (booking.reviewDetails?.rating || 5)
                              ? 'text-amber-500 fill-amber-500'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-600 italic">
                      "{booking.reviewDetails?.comment || 'Perfect experience, smooth pickup!'}"
                    </p>
                  </div>
                ) : (
                  <div className="pt-2">
                    <button
                      onClick={() => setReviewForm({ isOpen: true, booking, rating: 5, comment: '' })}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold rounded-xl transition-all shadow-sm"
                    >
                      <FiPlus className="w-4 h-4" />
                      Add Review
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={FiMessageSquare}
          title="No completed rentals yet"
          description="Once your booking is completed, you can write reviews and leave star ratings for the vehicles you drove."
        />
      )}

      {/* Review Submission Modal */}
      {reviewForm.isOpen && (
        <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-gray-200 rounded-2xl w-full max-w-md overflow-hidden shadow-xl">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Write a Review</h3>
                <p className="text-xs text-gray-500 mt-1">
                  Share your rating and feedback for {reviewForm.booking?.vehicle?.brand} {reviewForm.booking?.vehicle?.model}.
                </p>
              </div>
              <button
                onClick={() => setReviewForm({ isOpen: false, booking: null, rating: 5, comment: '' })}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <FiX className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((stars) => (
                    <button
                      type="button"
                      key={stars}
                      onClick={() => setReviewForm({ ...reviewForm, rating: stars })}
                      className="focus:outline-none"
                    >
                      <FiStar
                        className={`w-8 h-8 transition-colors ${
                          stars <= reviewForm.rating
                            ? 'text-amber-500 fill-amber-500'
                            : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Comment</label>
                <textarea
                  rows={4}
                  placeholder="Share your driving and booking experience..."
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setReviewForm({ isOpen: false, booking: null, rating: 5, comment: '' })}
                  className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-semibold rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold rounded-xl transition-all shadow-sm"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reviews;
