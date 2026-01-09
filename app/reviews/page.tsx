'use client';

import { useState } from 'react';
import CreateReviewTopic from '@/components/CreateReviewTopic';
import ReviewTopicList from '@/components/ReviewTopicList';
import ReviewStatsCard from '@/components/ReviewStatsCard';
import Header from '@/components/Header';

export default function ReviewsPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleTopicCreated = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ReviewStatsCard refreshKey={refreshKey} />
        
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <CreateReviewTopic onTopicCreated={handleTopicCreated} />
          </div>
          
          <div className="lg:col-span-2">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-full"></span>
                Review Topics
              </h2>
              <ReviewTopicList key={refreshKey} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

