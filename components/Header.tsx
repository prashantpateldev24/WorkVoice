'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const isVoting = pathname === '/voting';
  const isReviews = pathname === '/reviews';

  return (
    <div className="sticky top-0 z-50 bg-gradient-to-l from-blue-600 to-indigo-600 dark:from-gray-800 dark:to-gray-900 shadow-lg transition-shadow duration-300">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
        {/* Header Title - Compact */}
        <div className="pt-2 pb-1.5">
          <h1 className="text-lg sm:text-xl font-bold text-white transition-all duration-300 ease-in-out">WorkVoice</h1>
          <p className="text-xs text-blue-100 mt-0.5 transition-all duration-300 ease-in-out">Your voice, your workplace</p>
        </div>
        
        {/* Full Width Tabs */}
        <div className="flex gap-2 sm:gap-3 pb-2">
          <Link
            href="/voting"
            className={`flex-1 flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl transition-all duration-300 ease-in-out relative overflow-hidden ${
              isVoting
                ? 'bg-blue-500/30 dark:bg-blue-600/30 shadow-xl border-2 border-blue-300 dark:border-blue-400'
                : 'bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/20 text-white/80 hover:text-white'
            }`}
          >
            <span className={`text-base sm:text-lg transition-all duration-300 ${isVoting ? 'scale-110' : 'scale-100'}`}>📊</span>
            <span className={`text-xs sm:text-sm font-medium transition-all duration-300 ${isVoting ? 'text-yellow-400' : ''}`}>Voting System</span>
          </Link>

          <Link
            href="/reviews"
            className={`flex-1 flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl transition-all duration-300 ease-in-out relative overflow-hidden ${
              isReviews
                ? 'bg-blue-500/30 dark:bg-blue-600/30 shadow-xl border-2 border-blue-300 dark:border-blue-400'
                : 'bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/20 text-white/80 hover:text-white'
            }`}
          >
            <span className={`text-base sm:text-lg transition-all duration-300 ${isReviews ? 'scale-110' : 'scale-100'}`}>⭐</span>
            <span className={`text-xs sm:text-sm font-medium transition-all duration-300 ${isReviews ? 'text-yellow-400' : ''}`}>Review System</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

