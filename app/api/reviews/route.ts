import { NextRequest, NextResponse } from 'next/server';
import { createReviewTopic, getAllReviewTopics } from '@/lib/reviews';
import { ReviewTopicResponse } from '@/types/review';

export async function GET() {
  try {
    const topics = await getAllReviewTopics();
    return NextResponse.json({ topics });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch review topics' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { topic, description } = await request.json();
    const reviewTopic = await createReviewTopic(topic, description);
    return NextResponse.json({ topic: reviewTopic });
  } catch {
    return NextResponse.json({ error: 'Failed to create review topic' }, { status: 500 });
  }
}

