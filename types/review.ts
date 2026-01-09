export interface Review {
  id: string;
  topic: string;
  description: string;
  createdAt: number;
  reviews: ReviewItem[];
}

export interface ReviewItem {
  id: string;
  rating: number;
  comment: string;
  createdAt: number;
}

export interface CreateReviewTopicRequest {
  topic: string;
  description: string;
}

export interface SubmitReviewRequest {
  topicId: string;
  rating: number;
  comment: string;
}

export interface ReviewTopicResponse {
  id: string;
  topic: string;
  description: string;
  createdAt: number;
  totalReviews: number;
  averageRating: number;
}

export interface ReviewResponse {
  id: string;
  topic: string;
  description: string;
  createdAt: number;
  reviews: ReviewItem[];
  totalReviews: number;
  averageRating: number;
}

