'use client';

import React from 'react';
import { Search, Filter, X, CheckCircle, RotateCcw, Heart, Grid } from 'lucide-react';

const SearchFilter = ({ searchTerm, setSearchTerm, filter, setFilter }) => {
  const filterOptions = [
    {
      key: 'all',
      label: 'All Questions',
      icon: Grid,
      color: 'text-blue-400',
      bgColor: 'bg-blue-900/30',
      borderColor: 'border-blue-500/30'
    },
    {
      key: 'solved',
      label: 'Solved',
      icon: CheckCircle,
      color: 'text-green-400',
      bgColor: 'bg-green-900/30',
      borderColor: 'border-green-500/30'
    },
    {
      key: 'retry',
      label: 'Need Retry',
      icon: RotateCcw,
      color: 'text-orange-400',
      bgColor: 'bg-orange-900/30',
      borderColor: 'border-orange-500/30'
    },
    {
      key: 'favorites',
      label: 'Favorites',
      icon: Heart,
      color: 'text-pink-400',
      bgColor: 'bg-pink-900/30',
      borderColor: 'border-pink-500/30'
    }
  ];

  const clearSearch = () => {
    setSearchTerm('');
  };

  return (
    <div className="mb-8 animate-fadeIn" style={{ animationDelay: '0.3s' }}>
      <div className="glass rounded-2xl p-6 border border-white/10">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search Input */}
          <div className="flex-1 relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
              <Search className="text-dark-400 w-5 h-5" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search questions or notes..."
              className="w-full pl-12 pr-12 py-3 bg-dark-800/50 border border-dark-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-white placeholder-dark-400"
            />
            {searchTerm && (
              <button
                onClick={clearSearch}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-dark-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter Buttons */}
          <div className="flex items-center gap-2 lg:gap-3">
            <div className="hidden lg:flex items-center text-dark-300 mr-2">
              <Filter className="w-4 h-4 mr-1" />
              <span className="text-sm font-medium">Filter:</span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {filterOptions.map((option) => {
                const Icon = option.icon;
                const isActive = filter === option.key;
                
                return (
                  <button
                    key={option.key}
                    onClick={() => setFilter(option.key)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all text-sm relative ${
                      isActive
                        ? `${option.bgColor} ${option.color} ${option.borderColor} border shadow-lg transform scale-105`
                        : 'bg-dark-700/50 text-dark-300 border border-dark-600 hover:bg-dark-600/50 hover:text-white'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive && option.key === 'favorites' ? 'fill-current' : ''}`} />
                    <span className="hidden sm:inline">{option.label}</span>
                    {isActive && (
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Filters Display */}
        {(searchTerm || filter !== 'all') && (
          <div className="mt-4 pt-4 border-t border-dark-600">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-dark-300">Active filters:</span>
                <div className="flex items-center gap-2">
                  {searchTerm && (
                    <span className="bg-blue-900/30 text-blue-300 px-2 py-1 rounded-lg border border-blue-500/30">
                      Search: "{searchTerm}"
                    </span>
                  )}
                  {filter !== 'all' && (
                    <span className="bg-purple-900/30 text-purple-300 px-2 py-1 rounded-lg border border-purple-500/30">
                      Filter: {filterOptions.find(f => f.key === filter)?.label}
                    </span>
                  )}
                </div>
              </div>
              
              <button
                onClick={() => {
                  setSearchTerm('');
                  setFilter('all');
                }}
                className="text-dark-400 hover:text-white text-sm flex items-center gap-1 transition-colors"
              >
                <X className="w-3 h-3" />
                Clear all
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchFilter;