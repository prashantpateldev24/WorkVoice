import { NextRequest, NextResponse } from 'next/server';
import { getPollResults } from '@/lib/polls';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ pollId: string }> }
) {
  try {
    const { pollId } = await params;
    const results = await getPollResults(pollId);
    return NextResponse.json({ poll: results });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch poll' }, { status: 500 });
  }
}

