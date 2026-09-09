import { useCallback, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiMapPin, FiDroplet, FiSettings, FiUsers, FiHeart, FiCheck, FiImage, FiUser, FiInfo } from 'react-icons/fi';
import { getVehicle } from '../../redux/slices/vehicleSlice';
import { toggleWishlist } from '../../redux/slices/wishlistSlice';
import useAuth from '../../hooks/useAuth';
import Spinner from '../../components/common/Spinner';
import Button from '../../components/common/Button';
import StarRating from '../../components/common/StarRating';
import ReviewCard from '../../components/review/ReviewCard';
// Assuming we have getReviews for a vehicle, or reviews are populated in vehicle object
import api from '../../services/api';

const VehicleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated } = useAuth();
  
  const { vehicle, loading, error } = useSelector((state) => state.vehicle);
  const { wishlist } = useSelector((state) => state.wishlist);
  const [activeImage, setActiveImage] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [loadingFollow, setLoadingFollow] = useState(false);
  const [isCurrentlyRented, setIsCurrentlyRented] = useState(false);

  const fetchReviews = useCallback(async () => {
    try {
      setLoadingReviews(true);
      const { data } = await api.get(`/reviews/vehicle/${id}`);
      setReviews(data.reviews || data.data || data);
    } catch (err) {
      console.error('Failed to fetch reviews', err);
    } finally {
      setLoadingReviews(false);
    }
  }, [id]);

  useEffect(() => {
    dispatch(getVehicle(id));
    fetchReviews();
    
    // Fetch booked dates to check if currently rented
    const fetchBookedStatus = async () => {
      try {
        const { data } = await api.get(`/bookings/vehicle/${id}/booked-dates`);
        setIsCurrentlyRented(data.data?.isCurrentlyRented || false);
      } catch (error) {
        console.error('Failed to fetch booked status', error);
      }
    };
    fetchBookedStatus();

    // Check if user follows the owner
    const checkFollowing = async () => {
      if (isAuthenticated) {
        try {
          const res = await api.get('/users/favorites');
          const favorites = res.data.data.favorites;
          // vehicle owner might not be loaded yet, we'll check it below
          setIsFollowing(favorites.some(f => f._id === vehicle?.owner?._id));
        } catch (error) {
          console.error(error);
        }
      }
    };
    checkFollowing();
  }, [dispatch, fetchReviews, id, isAuthenticated, vehicle?.owner?._id]);

  const isWishlisted = wishlist.some(
    (item) => (item._id || item) === id
  );

  const handleWishlist = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    dispatch(toggleWishlist(id));
  };

  const handleBookNow = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    navigate(`/checkout/${id}`);
  };

  const handleFollowToggle = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setLoadingFollow(true);
    try {
      if (isFollowing) {
        await api.put(`/users/${vehicle.owner._id}/unfollow`);
        setIsFollowing(false);
      } else {
        await api.put(`/users/${vehicle.owner._id}/follow`);
        setIsFollowing(true);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingFollow(false);
    }
  };

  if (loading || !vehicle) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16 text-red-500">
        {error}
      </div>
    );
  }

  const images = vehicle.images || [];
  const displayImage = images[activeImage]?.url || images[activeImage] || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&q=80';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-blue-50/40 relative overflow-hidden">
      <div className="absolute inset-0 car-pattern pointer-events-none" />
      <div className="absolute top-20 -right-20 w-[500px] h-[500px] bg-blue-100/20 rounded-full blur-3xl pointer-events-none" />
    <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left: Images */}
        <div className="space-y-4">
          <div className="relative aspect-video rounded-3xl overflow-hidden bg-gray-100 border border-gray-200 group">
            <img 
              src={displayImage} 
              alt={vehicle.title} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <button
              onClick={handleWishlist}
              className="absolute top-4 right-4 w-12 h-12 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-center border border-gray-200 transition-all hover:bg-white active:scale-90 shadow-sm"
            >
              <FiHeart className={`w-6 h-6 transition-colors ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
            </button>
            <div className="absolute bottom-4 left-4 flex items-center gap-2">
              <div className="px-4 py-2 bg-white/90 backdrop-blur-md rounded-xl border border-gray-200 text-gray-900 font-semibold capitalize shadow-sm">
                {vehicle.category}
              </div>
              {isCurrentlyRented && (
                <div className="px-4 py-2 bg-red-500/90 backdrop-blur-md rounded-xl border border-red-400 text-white font-semibold text-sm shadow-sm animate-pulse">
                  Currently Rented
                </div>
              )}
            </div>
          </div>
          
          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === idx ? 'border-primary-500' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img.url || img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Details */}
        <div className="flex flex-col">
          <div className="mb-6">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{vehicle.title}</h1>
            <p className="text-lg text-gray-500 mb-4">{vehicle.brand} {vehicle.model} • {vehicle.year}</p>
            
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
                <StarRating rating={vehicle.rating || 0} size="sm" />
                <span className="text-gray-900 font-medium">{vehicle.rating?.toFixed(1) || 'New'}</span>
                <span className="text-gray-500">({vehicle.reviewCount || 0} reviews)</span>
              </div>
              
              {vehicle.location?.city && (
                <div className="flex items-center gap-1.5 text-gray-600">
                  <FiMapPin className="text-primary-600" />
                  {vehicle.location.city}{vehicle.location.state ? `, ${vehicle.location.state}` : ''}
                </div>
              )}
            </div>

            {/* Owner Section */}
            {vehicle.owner && (
              <div className="flex items-center justify-between bg-white border border-gray-100 shadow-sm p-4 rounded-2xl mb-2 mt-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center overflow-hidden">
                    {vehicle.owner.avatar?.url || (typeof vehicle.owner.avatar === 'string' && vehicle.owner.avatar) ? (
                      <img src={vehicle.owner.avatar?.url || vehicle.owner.avatar} alt={vehicle.owner.name} className="w-full h-full object-cover" />
                    ) : (
                      <FiUser className="w-6 h-6 text-indigo-400" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Listed by</p>
                    <p className="font-semibold text-gray-900">{vehicle.owner.name}</p>
                  </div>
                </div>
                <button
                  onClick={handleFollowToggle}
                  disabled={loadingFollow}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors border ${
                    isFollowing 
                      ? 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200' 
                      : 'bg-indigo-50 text-indigo-700 border-indigo-100 hover:bg-indigo-100'
                  }`}
                >
                  {loadingFollow ? '...' : isFollowing ? 'Following' : 'Follow'}
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-gray-50 border border-gray-200 p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-2">
              <FiDroplet className="w-6 h-6 text-primary-600" />
              <span className="text-sm text-gray-600">{vehicle.fuelType}</span>
            </div>
            <div className="bg-gray-50 border border-gray-200 p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-2">
              <FiSettings className="w-6 h-6 text-primary-600" />
              <span className="text-sm text-gray-600">{vehicle.transmission}</span>
            </div>
            <div className="bg-gray-50 border border-gray-200 p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-2">
              <FiUsers className="w-6 h-6 text-primary-600" />
              <span className="text-sm text-gray-600">{vehicle.seats} Seats</span>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
            <p className="text-gray-600 leading-relaxed">
              {vehicle.description || 'No description provided.'}
            </p>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Features</h3>
            <div className="grid grid-cols-2 gap-3">
              {(vehicle.features || []).map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2 text-gray-600 text-sm">
                  <FiCheck className="text-primary-600 w-4 h-4" />
                  {feature}
                </div>
              ))}
              {(!vehicle.features || vehicle.features.length === 0) && (
                <p className="text-gray-500 text-sm col-span-2">No special features listed.</p>
              )}
            </div>
          </div>

          {isCurrentlyRented && (
            <div className="mb-4 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
              <FiInfo className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-amber-800">This vehicle is currently rented</p>
                <p className="text-xs text-amber-600 mt-0.5">You can still book it for future available dates.</p>
              </div>
            </div>
          )}

          <div className="mt-auto pt-6 border-t border-gray-200 flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm mb-1">Rental Price</p>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-primary-600">₹{vehicle.pricePerDay?.toLocaleString()}</span>
                <span className="text-gray-500">/day</span>
              </div>
            </div>
            <Button size="lg" className="px-8 shadow-lg shadow-primary-500/20" onClick={handleBookNow}>
              Book Now
            </Button>
          </div>
        </div>
      </div>
      
      {/* Reviews Section */}
      <div className="mt-16 pt-10 border-t border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h2>
        {loadingReviews ? (
          <div className="py-10 text-center"><Spinner size="md" /></div>
        ) : reviews.length > 0 ? (
          <div className="space-y-2 max-w-3xl">
            {reviews.map((review) => (
              <ReviewCard key={review._id} review={review} />
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8 text-center max-w-3xl">
            <p className="text-gray-500">No reviews yet for this vehicle.</p>
          </div>
        )}
      </div>
    </div>
    </div>
  );
};

export default VehicleDetail;
