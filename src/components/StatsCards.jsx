'use client';

import React from 'react';
import { BookOpen, CheckCircle, RotateCcw, Heart, TrendingUp, Target, Clock, Star } from 'lucide-react';

const StatsCards = ({ stats }) => {
  const successRate = stats.total > 0 ? Math.round((stats.solved / stats.total) * 100) : 0;
  const retryRate = stats.total > 0 ? Math.round((stats.retry / stats.total) * 100) : 0;

  const statsData = [
    {
      title: 'Total Questions',
      value: stats.total,
      icon: BookOpen,
      color: 'blue',
      gradient: 'from-blue-600 to-blue-400',
      bgColor: 'bg-blue-900/30',
      borderColor: 'border-blue-500/30',
      textColor: 'text-blue-300',
      glowClass: 'glow-blue'
    },
    {
      title: 'Solved',
      value: stats.solved,
      percentage: successRate,
      icon: CheckCircle,
      color: 'green',
      gradient: 'from-green-600 to-emerald-400',
      bgColor: 'bg-green-900/30',
      borderColor: 'border-green-500/30',
      textColor: 'text-green-300',
      glowClass: 'glow-green'
    },
    {
      title: 'Need Retry',
      value: stats.retry,
      percentage: retryRate,
      icon: RotateCcw,
      color: 'orange',
      gradient: 'from-orange-600 to-yellow-400',
      bgColor: 'bg-orange-900/30',
      borderColor: 'border-orange-500/30',
      textColor: 'text-orange-300',
      glowClass: 'glow-orange'
    },
    {
      title: 'Favorites',
      value: stats.favorites,
      icon: Heart,
      color: 'pink',
      gradient: 'from-pink-600 to-rose-400',
      bgColor: 'bg-pink-900/30',
      borderColor: 'border-pink-500/30',
      textColor: 'text-pink-300',
      glowClass: 'glow-pink'
    }
  ];

  return (
    <div className="mb-12 animate-fadeIn" style={{ animationDelay: '0.1s' }}>
      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsData.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className={`glass rounded-2xl p-6 border ${stat.borderColor} card-hover group relative overflow-hidden`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background Gradient */}
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${stat.gradient} opacity-10 rounded-full blur-xl`}></div>
              
              <div className="relative z-10">
                {/* Icon */}
                <div className={`${stat.bgColor} ${stat.borderColor} border rounded-xl p-3 w-fit mb-4 group-hover:${stat.glowClass} transition-all duration-300`}>
                  <Icon className={`${stat.textColor} w-6 h-6`} />
                </div>
                
                {/* Value */}
                <div className="mb-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-white">
                      {stat.value}
                    </span>
                    {stat.percentage !== undefined && (
                      <span className={`text-sm ${stat.textColor} font-medium`}>
                        {stat.percentage}%
                      </span>
                    )}
                  </div>
                </div>
                
                {/* Title */}
                <p className="text-dark-300 text-sm font-medium group-hover:text-white transition-colors">
                  {stat.title}
                  <span className="block text-xs text-dark-400 group-hover:text-dark-200 mt-1">
                    Click to filter
                  </span>
                </p>
                
                {/* Progress Bar for solved and retry */}
                {(stat.title === 'Solved' || stat.title === 'Need Retry') && stats.total > 0 && (
                  <div className="mt-3">
                    <div className="w-full bg-dark-700 rounded-full h-2">
                      <div
                        className={`bg-gradient-to-r ${stat.gradient} h-2 rounded-full transition-all duration-500`}
                        style={{ width: `${stat.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Performance Summary */}
      {stats.total > 0 && (
        <div className="glass rounded-2xl p-6 border border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-3">
                <TrendingUp className="text-white w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Performance Summary</h3>
                <p className="text-dark-300 text-sm">Your learning progress overview</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6 text-sm">
              {/* Success Rate */}
              <div className="text-center">
                <div className="flex items-center gap-1 mb-1">
                  <Target className="w-4 h-4 text-green-400" />
                  <span className="text-dark-300">Success Rate</span>
                </div>
                <div className="text-2xl font-bold text-green-300">{successRate}%</div>
              </div>
              
              {/* Total Attempts */}
              <div className="text-center">
                <div className="flex items-center gap-1 mb-1">
                  <Clock className="w-4 h-4 text-blue-400" />
                  <span className="text-dark-300">Total Attempts</span>
                </div>
                <div className="text-2xl font-bold text-blue-300">
                  {stats.total + stats.retry}
                </div>
              </div>
              
              {/* Favorite Rate */}
              <div className="text-center">
                <div className="flex items-center gap-1 mb-1">
                  <Star className="w-4 h-4 text-pink-400" />
                  <span className="text-dark-300">Favorite Rate</span>
                </div>
                <div className="text-2xl font-bold text-pink-300">
                  {stats.total > 0 ? Math.round((stats.favorites / stats.total) * 100) : 0}%
                </div>
              </div>
            </div>
          </div>
          
          {/* Progress Indicator */}
          <div className="mt-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-dark-300">Overall Progress</span>
              <span className="text-sm font-medium text-white">{successRate}% Complete</span>
            </div>
            <div className="w-full bg-dark-700 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-green-500 to-emerald-400 h-3 rounded-full transition-all duration-700 relative overflow-hidden"
                style={{ width: `${successRate}%` }}
              >
                <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StatsCards;