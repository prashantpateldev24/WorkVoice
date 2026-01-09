import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPoll extends Document {
  question: string;
  options: string[];
  votes: Record<string, number>;
  voters: string[];
  createdAt: Date;
}

const PollSchema: Schema = new Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true,
    },
    options: {
      type: [String],
      required: true,
      validate: {
        validator: (options: string[]) => options.length >= 2,
        message: 'At least 2 options are required',
      },
    },
    votes: {
      type: Map,
      of: Number,
      default: {},
    },
    voters: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const Poll: Model<IPoll> = mongoose.models.Poll || mongoose.model<IPoll>('Poll', PollSchema);

export default Poll;

