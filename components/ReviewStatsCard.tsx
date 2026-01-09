'use client';

import { useEffect, useState } from 'react';

interface ReviewStatsCardProps {
  refreshKey: number;
}

export default function ReviewStatsCard({ refreshKey }: ReviewStatsCardProps) {
  const [stats, setStats] = useState({ total: 0, reviews: 0, averageRating: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/reviews');
        const data = await res.json();
        const total = data.topics?.length || 0;
        const allReviews = data.topics?.reduce((sum: number, topic: any) => sum + (topic.totalReviews || 0), 0) || 0;
        const avgRating = data.topics?.length > 0
          ? data.topics.reduce((sum: number, topic: any) => sum + (topic.averageRating || 0), 0) / data.topics.length
          : 0;
        setStats({ total, reviews: allReviews, averageRating: Math.round(avgRating * 10) / 10 });
      } catch (error) {
        console.error('Failed to fetch review stats:', error);
      }
    };
    fetchStats();
  }, [refreshKey]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 p-6 hover:shadow-xl transition-all">
        <div className="flex items-center">
          <div className="shrink-0 bg-purple-100 dark:bg-purple-900 rounded-lg p-3">
            <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Review Topics</p>
            <p className="text-2xl font-semibold text-gray-900 dark:text-white">{stats.total}</p>
          </div>
        </div>
      </div>

      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 p-6 hover:shadow-xl transition-all">
        <div className="flex items-center">
          <div className="shrink-0 bg-yellow-100 dark:bg-yellow-900 rounded-lg p-3">
            <svg className="w-6 h-6 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Reviews</p>
            <p className="text-2xl font-semibold text-gray-900 dark:text-white">{stats.reviews}</p>
          </div>
        </div>
      </div>

      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 p-6 hover:shadow-xl transition-all">
        <div className="flex items-center">
          <div className="shrink-0 bg-orange-100 dark:bg-orange-900 rounded-lg p-3">
            <svg className="w-6 h-6 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Avg Rating</p>
            <p className="text-2xl font-semibold text-gray-900 dark:text-white">{stats.averageRating > 0 ? `${stats.averageRating}★` : 'N/A'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

