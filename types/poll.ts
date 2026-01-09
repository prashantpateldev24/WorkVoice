export interface Poll {
  id: string;
  question: string;
  options: string[];
  createdAt: number;
  votes: Record<string, number>; // option index -> vote count
}

export interface CreatePollRequest {
  question: string;
  options: string[];
}

export interface VoteRequest {
  pollId: string;
  optionIndex: number;
}

export interface PollResponse {
  id: string;
  question: string;
  options: string[];
  createdAt: number;
  voteCounts: Record<string, number>;
  totalVotes: number;
}

