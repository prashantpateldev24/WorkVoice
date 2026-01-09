import { NextRequest, NextResponse } from 'next/server';
import { getReviewTopic } from '@/lib/reviews';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ topicId: string }> }
) {
  try {
    const { topicId } = await params;
    const topic = await getReviewTopic(topicId);
    return NextResponse.json({ topic });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch review topic' }, { status: 500 });
  }
}

