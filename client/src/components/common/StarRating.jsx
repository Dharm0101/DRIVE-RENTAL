import { useState } from 'react';
import { FiStar } from 'react-icons/fi';

const StarRating = ({
  rating = 0,
  onRate,
  interactive = false,
  size = 'md',
}) => {
  const [hovered, setHovered] = useState(0);
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-7 h-7',
  };

  return (
    <div className="inline-flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = interactive ? star <= (hovered || rating) : star <= rating;
        return (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onRate?.(star)}
            onMouseEnter={() => interactive && setHovered(star)}
            onMouseLeave={() => interactive && setHovered(0)}
            className={`transition-all duration-150 ${
              interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'
            }`}
          >
            <FiStar
              className={`${sizeClasses[size]} transition-colors ${
                filled
                  ? 'fill-amber-400 text-amber-400'
                  : 'text-dark-500'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
};

export default StarRating;
