import connectDB from './mongodb';
import Poll, { IPoll } from '@/models/Poll';
import { Poll as PollType, PollResponse } from '@/types/poll';

// Ensure database connection
async function ensureConnection() {
  await connectDB();
}

function toPollType(poll: IPoll): PollType {
  const votes: Record<string, number> = {};
  if (poll.votes instanceof Map) {
    poll.votes.forEach((v, k) => votes[k] = v);
  } else {
    Object.assign(votes, poll.votes);
  }
  return {
    id: String(poll._id),
    question: poll.question,
    options: poll.options,
    createdAt: poll.createdAt.getTime(),
    votes,
  };
}

function toPollResponse(poll: IPoll): PollResponse {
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
}

export async function createPoll(question: string, options: string[]): Promise<PollType> {
  try {
    await ensureConnection();
    const votesMap = new Map<string, number>();
    options.forEach((_, i) => votesMap.set(i.toString(), 0));
    const poll = new Poll({ question, options, votes: votesMap, voters: [] });
    await poll.save();
    return toPollType(poll);
  } catch (error) {
    throw error;
  }
}

export async function getPoll(pollId: string): Promise<PollType | undefined> {
  try {
    await ensureConnection();
    const poll = await Poll.findById(pollId);
    return poll ? toPollType(poll) : undefined;
  } catch {
    return undefined;
  }
}

export async function getAllPolls(): Promise<PollType[]> {
  try {
    await ensureConnection();
    const polls = await Poll.find().sort({ createdAt: -1 });
    return polls.map(toPollType);
  } catch (error) {
    throw error;
  }
}

export async function voteOnPoll(pollId: string, optionIndex: number, voterId: string) {
  try {
    await ensureConnection();
    const poll = await Poll.findById(pollId);
    if (!poll || poll.voters.includes(voterId)) return;
    
    const key = optionIndex.toString();
    const current = poll.votes instanceof Map ? (poll.votes.get(key) || 0) : (poll.votes[key] || 0);
    
    if (poll.votes instanceof Map) {
      poll.votes.set(key, current + 1);
    } else {
      poll.votes[key] = current + 1;
    }
    
    poll.voters.push(voterId);
    await poll.save();
  } catch (error) {
    throw error;
  }
}

export async function getPollResults(pollId: string): Promise<PollResponse | null> {
  try {
    await ensureConnection();
    const poll = await Poll.findById(pollId);
    return poll ? toPollResponse(poll) : null;
  } catch {
    return null;
  }
}

// Helper to generate anonymous voter ID
export function generateVoterId(): string {
  return `voter_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

