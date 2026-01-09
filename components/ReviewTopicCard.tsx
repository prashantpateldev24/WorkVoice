'use client';

import { useState } from 'react';
import { ReviewTopicResponse, ReviewResponse } from '@/types/review';

interface ReviewTopicCardProps {
  topic: ReviewTopicResponse;
  onReviewSubmitted: () => void;
}

export default function ReviewTopicCard({ topic, onReviewSubmitted }: ReviewTopicCardProps) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [hasReviewed, setHasReviewed] = useState(false);
  const [showReviews, setShowReviews] = useState(false);
  const [reviews, setReviews] = useState<ReviewResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;
    try {
      await fetch(`/api/reviews/${topic.id}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating, comment }),
      });
      setHasReviewed(true);
      setRating(0);
      setComment('');
      onReviewSubmitted();
    } catch (error) {
      console.error('Failed to submit review:', error);
    }
  };

  const loadReviews = async () => {
    try {
      const res = await fetch(`/api/reviews/${topic.id}`);
      const data = await res.json();
      setReviews(data.topic);
      setShowReviews(true);
    } catch (error) {
      console.error('Failed to load reviews:', error);
    }
  };

  const renderStars = (value: number) => {
    return [1, 2, 3, 4, 5].map((star) => (
      <button
        key={star}
        type="button"
        onClick={() => setRating(star)}
        className={`text-3xl transition-all ${star <= value ? 'text-yellow-400 hover:text-yellow-500' : 'text-gray-300 dark:text-gray-600 hover:text-gray-400'}`}
      >
        ★
      </button>
    ));
  };

  return (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 p-6 mb-4 hover:shadow-xl transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">{topic.topic}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{topic.description}</p>
        </div>
        <div className="ml-4 text-right">
          <div className="text-sm font-bold text-yellow-600 dark:text-yellow-400">
            {topic.averageRating > 0 ? `${topic.averageRating}★` : 'No ratings'}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">{topic.totalReviews} reviews</div>
        </div>
      </div>

      {!hasReviewed && !showReviews ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Rating
            </label>
            <div className="flex gap-1">{renderStars(rating)}</div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Comment
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write your review..."
              rows={3}
              className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white text-sm transition-all"
              required
            />
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={rating === 0}
              className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-semibold text-sm shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 disabled:transform-none"
            >
              Submit Review
            </button>
            <button
              type="button"
              onClick={loadReviews}
              className="px-4 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 font-medium text-sm transition-all"
            >
              View Reviews
            </button>
          </div>
        </form>
      ) : showReviews && reviews ? (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="text-md font-semibold text-gray-900 dark:text-white">
              Reviews ({reviews.totalReviews})
            </h4>
            <button
              onClick={() => setShowReviews(false)}
              className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400"
            >
              Back
            </button>
          </div>
          {reviews.reviews.map((review) => (
            <div key={review.id} className="bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-all">
              <div className="flex justify-between items-start mb-2">
                <div className="text-yellow-400 text-lg">
                  {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {new Date(review.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300">{review.comment}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Review submitted successfully!</p>
          <button
            onClick={loadReviews}
            className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 font-semibold text-sm shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            View All Reviews
          </button>
        </div>
      )}
    </div>
  );
}

