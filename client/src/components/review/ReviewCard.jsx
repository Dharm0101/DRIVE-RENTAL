import StarRating from '../common/StarRating';

const ReviewCard = ({ review }) => {
  const user = review.user || {};
  const initial = user.name?.charAt(0)?.toUpperCase() || 'U';

  const formatDate = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="flex gap-4 py-4 border-b border-white/5 last:border-0">
      {/* Avatar */}
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0 overflow-hidden">
        {user.avatar?.url || (typeof user.avatar === 'string' && user.avatar) ? (
          <img
            src={user.avatar?.url || user.avatar}
            alt={user.name}
            className="w-full h-full object-cover"
          />
        ) : (
          initial
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-sm font-semibold text-white">
            {user.name || 'User'}
          </span>
          <span className="text-xs text-dark-500">{formatDate(review.createdAt)}</span>
        </div>
        <StarRating rating={review.rating} size="sm" />
        <p className="text-sm text-dark-300 mt-2 leading-relaxed">
          {review.comment}
        </p>
      </div>
    </div>
  );
};

export default ReviewCard;
