import connectDB from './mongodb';
import ReviewTopic, { IReviewTopic, IReviewItem } from '@/models/Review';
import { ReviewTopicResponse, ReviewResponse, ReviewItem } from '@/types/review';

async function ensureConnection() {
  await connectDB();
}

function toReviewTopicResponse(topic: IReviewTopic): ReviewTopicResponse {
  const totalReviews = topic.reviews.length;
  const averageRating = totalReviews > 0
    ? topic.reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews
    : 0;

  return {
    id: String(topic._id),
    topic: topic.topic,
    description: topic.description,
    createdAt: topic.createdAt.getTime(),
    totalReviews,
    averageRating: Math.round(averageRating * 10) / 10,
  };
}

function toReviewItem(item: IReviewItem): ReviewItem {
  return {
    id: item._id ? String(item._id) : `review_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    rating: item.rating,
    comment: item.comment,
    createdAt: item.createdAt.getTime(),
  };
}

function toReviewResponse(topic: IReviewTopic): ReviewResponse {
  const totalReviews = topic.reviews.length;
  const averageRating = totalReviews > 0
    ? topic.reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews
    : 0;

  return {
    id: String(topic._id),
    topic: topic.topic,
    description: topic.description,
    createdAt: topic.createdAt.getTime(),
    reviews: topic.reviews.map(toReviewItem),
    totalReviews,
    averageRating: Math.round(averageRating * 10) / 10,
  };
}

export async function createReviewTopic(topic: string, description: string): Promise<ReviewTopicResponse> {
  try {
    await ensureConnection();
    const reviewTopic = new ReviewTopic({ topic, description, reviews: [], reviewers: [] });
    await reviewTopic.save();
    return toReviewTopicResponse(reviewTopic);
  } catch (error) {
    throw error;
  }
}

export async function getAllReviewTopics(): Promise<ReviewTopicResponse[]> {
  try {
    await ensureConnection();
    const topics = await ReviewTopic.find().sort({ createdAt: -1 });
    return topics.map(toReviewTopicResponse);
  } catch (error) {
    throw error;
  }
}

export async function getReviewTopic(topicId: string): Promise<ReviewResponse | null> {
  try {
    await ensureConnection();
    const topic = await ReviewTopic.findById(topicId);
    return topic ? toReviewResponse(topic) : null;
  } catch {
    return null;
  }
}

export async function submitReview(topicId: string, rating: number, comment: string, reviewerId: string) {
  try {
    await ensureConnection();
    const topic = await ReviewTopic.findById(topicId);
    if (!topic || topic.reviewers.includes(reviewerId)) return;

    topic.reviews.push({
      rating,
      comment,
      reviewerId,
      createdAt: new Date(),
    } as IReviewItem);

    topic.reviewers.push(reviewerId);
    await topic.save();
  } catch (error) {
    throw error;
  }
}

export function generateReviewerId(): string {
  return `reviewer_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

