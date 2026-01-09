'use client';

import { useState } from 'react';
import { PollResponse } from '@/types/poll';

interface PollCardProps {
  poll: PollResponse;
  onVote: () => void;
}

export default function PollCard({ poll, onVote }: PollCardProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleVote = async () => {
    if (selectedOption === null) return;
    try {
      await fetch(`/api/polls/${poll.id}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ optionIndex: selectedOption }),
      });
      setHasVoted(true);
      setShowResults(true);
      onVote();
    } catch (error) {
      console.error('Failed to vote:', error);
    }
  };

  const getPercentage = (index: number) => {
    if (poll.totalVotes === 0) return 0;
    const votes = poll.voteCounts[index.toString()] || 0;
    return Math.round((votes / poll.totalVotes) * 100);
  };

  return (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 p-6 mb-4 hover:shadow-xl transition-all">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white flex-1">
          {poll.question}
        </h3>
        <span className="ml-4 px-3 py-1 bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 text-blue-700 dark:text-blue-300 rounded-full text-xs font-semibold">
          {poll.totalVotes} votes
        </span>
      </div>

      {!hasVoted && !showResults ? (
        <div className="space-y-3">
          {poll.options.map((option, index) => (
            <label
              key={index}
              className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                selectedOption === index
                  ? 'border-blue-500 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 shadow-md'
                  : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 hover:bg-gray-50 dark:hover:bg-gray-700/50'
              }`}
            >
              <input
                type="radio"
                name={`poll-${poll.id}`}
                value={index}
                checked={selectedOption === index}
                onChange={() => setSelectedOption(index)}
                className="mr-3 w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300 flex-1">{option}</span>
            </label>
          ))}
          <button
            onClick={handleVote}
            disabled={selectedOption === null}
            className="w-full px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-semibold text-sm mt-4 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 disabled:transform-none"
          >
            Submit Vote
          </button>
          <button
            onClick={() => setShowResults(true)}
            className="w-full px-4 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 font-medium text-sm mt-2 transition-all"
          >
            View Results
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {poll.options.map((option, index) => {
            const votes = poll.voteCounts[index.toString()] || 0;
            const percentage = getPercentage(index);
            return (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{option}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{votes} ({percentage}%)</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden shadow-inner">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-indigo-500 h-3 rounded-full transition-all duration-500 shadow-sm"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
          {!hasVoted && (
            <button
              onClick={() => setShowResults(false)}
              className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 font-medium text-sm mt-4"
            >
              Back to Vote
            </button>
          )}
        </div>
      )}
    </div>
  );
}
