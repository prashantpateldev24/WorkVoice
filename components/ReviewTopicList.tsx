'use client';

import { useEffect, useState } from 'react';
import { ReviewTopicResponse } from '@/types/review';
import ReviewTopicCard from './ReviewTopicCard';

export default function ReviewTopicList() {
  const [topics, setTopics] = useState<ReviewTopicResponse[]>([]);

  const fetchTopics = async () => {
    try {
      const res = await fetch('/api/reviews');
      const data = await res.json();
      setTopics(data.topics || []);
    } catch (error) {
      console.error('Failed to fetch review topics:', error);
    }
  };

  useEffect(() => {
    (async () => {
      await fetchTopics();
    })();
  }, []);

  if (topics.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400 text-sm">No review topics available. Create one to get started.</p>
      </div>
    );
  }

  return (
    <div>
      {topics.map((topic) => (
        <ReviewTopicCard key={topic.id} topic={topic} onReviewSubmitted={fetchTopics} />
      ))}
    </div>
  );
}

