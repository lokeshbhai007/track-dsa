'use client';

import React from 'react';
import { BookOpen, Sparkles } from 'lucide-react';

const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="glass rounded-2xl p-8 border border-white/10">
        <div className="flex flex-col items-center space-y-6">
          {/* Animated Icon */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full opacity-20 animate-ping"></div>
            <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 rounded-full p-4">
              <BookOpen className="text-white w-8 h-8 animate-pulse" />
            </div>
            <Sparkles className="absolute -top-2 -right-2 text-yellow-400 w-4 h-4 animate-bounce" />
          </div>
          
          {/* Loading Text */}
          <div className="text-center">
            <h3 className="text-xl font-semibold text-white mb-2">Loading Questions</h3>
            <p className="text-dark-300">Fetching your study progress...</p>
          </div>
          
          {/* Loading Bar */}
          <div className="w-32 h-1 bg-dark-700 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;