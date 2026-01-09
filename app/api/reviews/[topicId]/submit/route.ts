import { NextRequest, NextResponse } from 'next/server';
import { submitReview, generateReviewerId } from '@/lib/reviews';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ topicId: string }> }
) {
  try {
    const { topicId } = await params;
    const { rating, comment } = await request.json();
    let reviewerId = request.cookies.get('reviewerId')?.value || generateReviewerId();

    await submitReview(topicId, rating, comment, reviewerId);

    const response = NextResponse.json({ success: true });
    response.cookies.set('reviewerId', reviewerId, { maxAge: 60 * 60 * 24 * 365 });
    return response;
  } catch {
    return NextResponse.json({ error: 'Failed to submit review' }, { status: 500 });
  }
}

