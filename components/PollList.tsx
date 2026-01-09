'use client';

import { useEffect, useState } from 'react';
import { PollResponse } from '@/types/poll';
import PollCard from './PollCard';

export default function PollList() {
  const [polls, setPolls] = useState<PollResponse[]>([]);

  const fetchPolls = async () => {
    try {
      const res = await fetch('/api/polls');
      const data = await res.json();
      setPolls(data.polls || []);
    } catch (error) {
      console.error('Failed to fetch polls:', error);
    }
  };

  useEffect(() => {
    (async () => {
      await fetchPolls();
    })();
  }, []);

  if (polls.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400 text-sm">No polls available. Create one to get started.</p>
      </div>
    );
  }

  return (
    <div>
      {polls.map((poll) => (
        <PollCard key={poll.id} poll={poll} onVote={fetchPolls} />
      ))}
    </div>
  );
}
