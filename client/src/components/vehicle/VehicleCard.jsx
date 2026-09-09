import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FiHeart, FiMapPin, FiDroplet, FiSettings, FiUsers } from 'react-icons/fi';
import StarRating from '../common/StarRating';
import { toggleWishlist } from '../../redux/slices/wishlistSlice';
import useAuth from '../../hooks/useAuth';

const VehicleCard = ({ vehicle, index = 0 }) => {
  const dispatch = useDispatch();
  const { isAuthenticated } = useAuth();
  const { wishlist } = useSelector((state) => state.wishlist);

  const isWishlisted = wishlist.some(
    (item) => (item._id || item) === vehicle._id
  );

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isAuthenticated) {
      dispatch(toggleWishlist(vehicle._id));
    }
  };

  const image =
    vehicle.images?.[0]?.url ||
    vehicle.images?.[0] ||
    'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&q=80';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group"
    >
      <Link to={`/vehicles/${vehicle._id}`}>
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-gray-300 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          {/* Image */}
          <div className="relative aspect-video overflow-hidden">
            <img
              src={image}
              alt={vehicle.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent" />

            {/* Category badge */}
            <span className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold text-gray-900 rounded-lg shadow-sm capitalize">
              {vehicle.category}
            </span>

            {/* Wishlist */}
            {isAuthenticated && (
              <button
                onClick={handleWishlist}
                className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-white/90 backdrop-blur-sm shadow-sm flex items-center justify-center transition-all hover:bg-white active:scale-90"
              >
                <FiHeart
                  className={`w-4 h-4 transition-colors ${
                    isWishlisted
                      ? 'fill-red-500 text-red-500'
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                />
              </button>
            )}
          </div>

          {/* Content */}
          <div className="p-4 space-y-3">
            <div>
              <h3 className="font-semibold text-gray-900 truncate text-lg">
                {vehicle.title}
              </h3>
              <p className="text-sm text-gray-500">
                {vehicle.brand} · {vehicle.model}
              </p>
            </div>

            {/* Specs */}
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <FiDroplet className="w-3.5 h-3.5" />
                {vehicle.fuelType}
              </span>
              <span className="flex items-center gap-1">
                <FiSettings className="w-3.5 h-3.5" />
                {vehicle.transmission}
              </span>
              <span className="flex items-center gap-1">
                <FiUsers className="w-3.5 h-3.5" />
                {vehicle.seats} seats
              </span>
            </div>

            {/* Location */}
            {vehicle.location?.city && (
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <FiMapPin className="w-3.5 h-3.5" />
                {vehicle.location.city}
                {vehicle.location.state ? `, ${vehicle.location.state}` : ''}
              </div>
            )}

            {/* Rating */}
            <div className="flex items-center gap-2">
              <StarRating rating={vehicle.averageRating || 0} size="sm" />
              <span className="text-xs text-gray-500">
                ({vehicle.totalReviews || 0})
              </span>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
              <div>
                <span className="text-2xl font-bold gradient-text">
                  ₹{vehicle.pricePerDay?.toLocaleString()}
                </span>
                <span className="text-sm text-gray-500">/day</span>
              </div>
              <span className="text-sm text-primary-600 font-medium group-hover:text-primary-700 transition-colors">
                View Details →
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default VehicleCard;
