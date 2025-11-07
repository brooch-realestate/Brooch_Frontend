'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface Review {
  id: string;
  userName: string;
  userImage: string;
  rating: number;
  date: string;
  comment: string;
}

interface CustomerReviewsProps {
  reviews: Review[];
  onSubmitReview?: (rating: number, comment: string) => void;
}

export default function CustomerReviews({
  reviews,
  onSubmitReview,
}: CustomerReviewsProps) {
  const [newRating, setNewRating] = useState(0);
  const [newComment, setNewComment] = useState('');
  const [hoveredStar, setHoveredStar] = useState(0);

  const handleSubmit = () => {
    if (newRating > 0 && newComment.trim()) {
      onSubmitReview?.(newRating, newComment);
      setNewRating(0);
      setNewComment('');
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mt-6">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h3>

      {/* Existing Reviews */}
      <div className="space-y-6 mb-8">
        {reviews.map((review) => (
          <div key={review.id} className="pb-6 border-b border-gray-200 last:border-0">
            {/* User Info */}
            <div className="flex items-start gap-4 mb-3">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                <Image
                  src={review.userImage}
                  alt={review.userName}
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-semibold text-gray-900">{review.userName}</h4>
                  <span className="text-sm text-gray-500">{review.date}</span>
                </div>

                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, index) => (
                    <Image
                      key={index}
                      src="/star.svg"
                      alt=""
                      width={16}
                      height={16}
                      className={`w-4 h-4 ${
                        index < review.rating ? 'opacity-100' : 'opacity-30'
                      }`}
                    />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  {review.comment}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Review Form */}
      <div className="pt-6 border-t border-gray-200">
        <h4 className="font-semibold text-gray-900 mb-4">Leave a Review</h4>

        {/* Rating Selection */}
        <div className="mb-4">
          <p className="text-sm text-gray-700 mb-2">Your Rating</p>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setNewRating(star)}
                onMouseEnter={() => setHoveredStar(star)}
                onMouseLeave={() => setHoveredStar(0)}
                className="transition-transform hover:scale-110"
              >
                <Image
                  src="/star.svg"
                  alt={`${star} star`}
                  width={24}
                  height={24}
                  className={`w-6 h-6 ${
                    star <= (hoveredStar || newRating)
                      ? 'opacity-100'
                      : 'opacity-30'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Comment Textarea */}
        <div className="mb-4">
          <label className="block text-sm text-gray-700 mb-2">
            Your Review
          </label>
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Share your experience with this property..."
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none resize-none"
          />
        </div>

        {/* Submit Button */}
        <Button
          onClick={handleSubmit}
          disabled={newRating === 0 || !newComment.trim()}
          className="bg-primary-500 hover:bg-primary-600 text-white font-semibold py-6 px-8 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Submit Review
        </Button>
      </div>
    </div>
  );
}
