import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IReviewItem {
  _id?: mongoose.Types.ObjectId;
  rating: number;
  comment: string;
  reviewerId: string;
  createdAt: Date;
}

export interface IReviewTopic extends Document {
  topic: string;
  description: string;
  reviews: IReviewItem[];
  reviewers: string[];
  createdAt: Date;
}

const ReviewItemSchema: Schema = new Schema({
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  comment: {
    type: String,
    required: true,
    trim: true,
  },
  reviewerId: {
    type: String,
    required: true,
  },
}, {
  timestamps: true,
  _id: true,
});

const ReviewTopicSchema: Schema = new Schema(
  {
    topic: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    reviews: {
      type: [ReviewItemSchema],
      default: [],
    },
    reviewers: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const ReviewTopic: Model<IReviewTopic> = mongoose.models.ReviewTopic || mongoose.model<IReviewTopic>('ReviewTopic', ReviewTopicSchema);

export default ReviewTopic;

