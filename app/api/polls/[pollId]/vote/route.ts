import { NextRequest, NextResponse } from 'next/server';
import { voteOnPoll, generateVoterId } from '@/lib/polls';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ pollId: string }> }
) {
  try {
    const { pollId } = await params;
    const { optionIndex } = await request.json();
    let voterId = request.cookies.get('voterId')?.value || generateVoterId();
    
    await voteOnPoll(pollId, optionIndex, voterId);
    
    const response = NextResponse.json({ success: true });
    response.cookies.set('voterId', voterId, { maxAge: 60 * 60 * 24 * 365 });
    return response;
  } catch {
    return NextResponse.json({ error: 'Failed to vote' }, { status: 500 });
  }
}

