import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiUser, FiStar, FiChevronRight } from 'react-icons/fi';
import api from '../../services/api';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';

const FavoriteOwners = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const res = await api.get('/users/favorites');
      setFavorites(res.data.data.favorites);
    } catch (error) {
      console.error('Error fetching favorites', error);
    } finally {
      setLoading(false);
    }
  };

  const unfollowOwner = async (ownerId) => {
    try {
      await api.put(`/users/${ownerId}/unfollow`);
      setFavorites(favorites.filter(fav => fav._id !== ownerId));
    } catch (error) {
      console.error('Error unfollowing owner', error);
    }
  };

  if (loading) return <Spinner />;

  if (!favorites.length) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <EmptyState
          title="No Favorite Owners"
          message="You aren't following any vehicle owners yet. Follow owners to get notified when they list new vehicles!"
          icon={FiStar}
          actionLabel="Browse Vehicles"
          onAction={() => window.location.href = '/vehicles'}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Favorite Owners</h1>
          <p className="text-sm text-gray-500 mt-1">Owners you follow for updates</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favorites.map((owner) => (
          <div key={owner._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-md p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center overflow-hidden flex-shrink-0">
                {owner.avatar?.url || (typeof owner.avatar === 'string' && owner.avatar) ? (
                  <img src={owner.avatar?.url || owner.avatar} alt={owner.name} className="w-full h-full object-cover" />
                ) : (
                  <FiUser className="w-8 h-8 text-indigo-500" />
                )}
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">{owner.name}</h3>
                <p className="text-sm text-gray-500">{owner.email}</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-100">
              <button
                onClick={() => unfollowOwner(owner._id)}
                className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
              >
                Unfollow
              </button>
              <Link
                to={`/vehicles?search=${encodeURIComponent(owner.name)}`}
                className="flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
              >
                View Vehicles <FiChevronRight />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FavoriteOwners;
