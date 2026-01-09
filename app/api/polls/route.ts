import { NextRequest, NextResponse } from 'next/server';
import { createPoll } from '@/lib/polls';
import { PollResponse } from '@/types/poll';
import connectDB from '@/lib/mongodb';
import Poll from '@/models/Poll';

export async function GET() {
  try {
    await connectDB();
    const allPolls = await Poll.find().sort({ createdAt: -1 });
    
    const pollsWithResults: PollResponse[] = allPolls.map(poll => {
      const voteCounts: Record<string, number> = {};
      if (poll.votes instanceof Map) {
        poll.votes.forEach((v, k) => voteCounts[k] = v);
      } else {
        Object.assign(voteCounts, poll.votes);
      }
      return {
        id: String(poll._id),
        question: poll.question,
        options: poll.options,
        createdAt: poll.createdAt.getTime(),
        voteCounts,
        totalVotes: Object.values(voteCounts).reduce((sum, count) => sum + count, 0),
      };
    });
    
    // Calculate total unique participants across all polls
    const allVoters = new Set<string>();
    allPolls.forEach(poll => {
      poll.voters.forEach(voter => allVoters.add(voter));
    });
    const totalParticipants = allVoters.size;
    
    return NextResponse.json({ 
      polls: pollsWithResults,
      totalParticipants 
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch polls' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { question, options } = await request.json();
    const poll = await createPoll(question, options);
    const response: PollResponse = {
      id: poll.id,
      question: poll.question,
      options: poll.options,
      createdAt: poll.createdAt,
      voteCounts: poll.votes,
      totalVotes: 0,
    };
    return NextResponse.json({ poll: response });
  } catch {
    return NextResponse.json({ error: 'Failed to create poll' }, { status: 500 });
  }
}

