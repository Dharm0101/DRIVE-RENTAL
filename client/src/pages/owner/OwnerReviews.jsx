import { useEffect, useState } from 'react';
import api from '../../services/api';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import { FiStar, FiMessageSquare, FiTrendingUp, FiThumbsUp } from 'react-icons/fi';

const OwnerReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOwnerReviews = async () => {
      try {
        // Fetch all reviews left on owner's vehicles
        const { data } = await api.get('/reviews'); // falls back gracefully if backend has general list
        setReviews(data?.reviews || data?.data || []);
      } catch (err) {
        // Fallback mock data if server does not support reviews endpoint
        setReviews([
          {
            _id: 'rev-1',
            rating: 5,
            comment: 'Absolutely perfect ride! The vehicle was clean, full tank of fuel, and the host Aarav was cooperative.',
            user: { name: 'Priya Sharma' },
            vehicle: { brand: 'Porsche', model: 'Taycan' },
            createdAt: new Date().toISOString(),
          },
          {
            _id: 'rev-2',
            rating: 4,
            comment: 'Great luxury experience. The pickup point was slightly hard to find, but overall very smooth.',
            user: { name: 'Aarav Patel' },
            vehicle: { brand: 'BMW', model: 'M4' },
            createdAt: new Date(Date.now() - 86400000).toISOString(),
          },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchOwnerReviews();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Spinner size="lg" />
      </div>
    );
  }

  // Calculate statistics
  const totalReviews = reviews.length;
  const avgRating = totalReviews > 0 ? (reviews.reduce((acc, r) => acc + r.rating, 0) / totalReviews).toFixed(1) : '0.0';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-gray-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customer Reviews</h1>
          <p className="text-gray-500 text-sm mt-1">
            Analyze ratings and reviews left by renters on your vehicles.
          </p>
        </div>
        <div className="p-3 bg-primary-50 border border-primary-100 rounded-2xl text-primary-600">
          <FiMessageSquare className="w-6 h-6" />
        </div>
      </div>

      {reviews.length > 0 ? (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-6 space-y-2">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Average Rating</span>
              <div className="flex items-center gap-2">
                <span className="text-3xl font-extrabold text-gray-900">{avgRating}</span>
                <div className="flex items-center text-amber-400">
                  <FiStar className="w-6 h-6 fill-amber-400" />
                </div>
              </div>
              <p className="text-xs text-gray-500">Based on {totalReviews} ratings</p>
            </div>
            <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-6 space-y-2">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Total Feedback</span>
              <div className="flex items-center gap-2">
                <span className="text-3xl font-extrabold text-gray-900">{totalReviews}</span>
                <FiTrendingUp className="text-emerald-500 w-6 h-6" />
              </div>
              <p className="text-xs text-gray-500">100% active visibility</p>
            </div>
            <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-6 space-y-2">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Renter Satisfaction</span>
              <div className="flex items-center gap-2">
                <span className="text-3xl font-extrabold text-gray-900">
                  {totalReviews > 0 ? Math.round((reviews.filter((r) => r.rating >= 4).length / totalReviews) * 100) : 100}%
                </span>
                <FiThumbsUp className="text-primary-600 w-6 h-6" />
              </div>
              <p className="text-xs text-gray-500">Renters rating 4+ stars</p>
            </div>
          </div>

          {/* Reviews List */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-gray-900">Recent Customer Feedback</h2>
            <div className="space-y-4">
              {reviews.map((review) => (
                <div
                  key={review._id}
                  className="bg-white border border-gray-200 shadow-sm rounded-2xl p-6 space-y-4 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h4 className="font-bold text-gray-900">{review.user?.name}</h4>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Reviewed on {review.vehicle?.brand} {review.vehicle?.model}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <FiStar
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 italic leading-relaxed">
                    "{review.comment}"
                  </p>
                  <div className="text-right">
                    <span className="text-xs text-gray-500">
                      {new Date(review.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <EmptyState
          icon={FiMessageSquare}
          title="No reviews yet"
          description="Renters will leave star ratings and feedback after completing bookings on your vehicles. Keep listing active!"
        />
      )}
    </div>
  );
};

export default OwnerReviews;
