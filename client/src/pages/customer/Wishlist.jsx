import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getWishlist } from '../../redux/slices/wishlistSlice';
import VehicleCard from '../../components/vehicle/VehicleCard';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import { FiHeart } from 'react-icons/fi';

const Wishlist = () => {
  const dispatch = useDispatch();
  const { wishlist, loading } = useSelector((state) => state.wishlist);

  useEffect(() => {
    dispatch(getWishlist());
  }, [dispatch]);

  if (loading && wishlist.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <Spinner size="lg" />
      </div>
    );
  }

  // Ensure wishlist only contains populated vehicle objects, not just IDs
  // If a vehicle is not populated, we might just have an ID.
  // We'll map through them and only render if it's an object with a title.
  const validWishlist = wishlist.filter(item => typeof item === 'object' && item.title);

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center border border-red-500/20 text-red-500">
          <FiHeart className="w-6 h-6 fill-red-500" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-1">My Wishlist</h1>
          <p className="text-gray-500">Vehicles you've saved for later</p>
        </div>
      </div>

      {validWishlist.length === 0 ? (
        <EmptyState
          title="Your wishlist is empty"
          description="Save your favorite vehicles to find them easily later."
          actionLabel="Browse Vehicles"
          onAction={() => window.location.href = '/vehicles'}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {validWishlist.map((vehicle, idx) => (
            <VehicleCard key={vehicle._id} vehicle={vehicle} index={idx} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
