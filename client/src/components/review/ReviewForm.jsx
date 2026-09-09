import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import StarRating from '../common/StarRating';
import Button from '../common/Button';
import { createReview } from '../../redux/slices/reviewSlice';

const ReviewForm = ({ vehicleId }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.review);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rating) {
      toast.error('Please select a rating');
      return;
    }
    if (!comment.trim()) {
      toast.error('Please write a review');
      return;
    }
    try {
      await dispatch(
        createReview({ vehicle: vehicleId, rating, comment })
      ).unwrap();
      toast.success('Review submitted successfully!');
      setRating(0);
      setComment('');
    } catch (err) {
      toast.error(err || 'Failed to submit review');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-4">
      <h4 className="font-semibold text-white">Write a Review</h4>
      <div>
        <label className="block text-sm text-dark-400 mb-2">Your Rating</label>
        <StarRating rating={rating} onRate={setRating} interactive size="lg" />
      </div>
      <div>
        <label className="block text-sm text-dark-400 mb-2">Your Review</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your experience with this vehicle..."
          rows={4}
          className="w-full px-4 py-3 bg-dark-800/50 border border-dark-600 rounded-xl text-dark-50 placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all resize-y"
        />
      </div>
      <Button type="submit" loading={loading}>
        Submit Review
      </Button>
    </form>
  );
};

export default ReviewForm;
