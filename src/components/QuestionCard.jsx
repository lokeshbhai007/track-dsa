'use client';

import React, { useState } from 'react';
import { Heart, RotateCcw, CheckCircle, AlertCircle, Trash2, Calendar, Hash, Eye, EyeOff } from 'lucide-react';

const QuestionCard = ({ question, onUpdate, onDelete }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleToggleFavorite = async () => {
    setIsUpdating(true);
    await onUpdate(question._id, { isFavorite: !question.isFavorite });
    setIsUpdating(false);
  };

  const handleToggleStatus = async () => {
    setIsUpdating(true);
    const newStatus = question.status === 'solved' ? 'retry' : 'solved';
    const newNote = newStatus === 'solved' ? '' : question.note;
    await onUpdate(question._id, { status: newStatus, note: newNote });
    setIsUpdating(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      await onDelete(question._id);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      }),
      time: date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    };
  };

  const { date, time } = formatDate(question.createdAt);
  const isUpdated = question.createdAt !== question.updatedAt;

  return (
    <div className="glass rounded-2xl p-6 border border-white/10 card-hover group">
      <div className="flex items-start justify-between">
        {/* Left Section - Question Info */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            {/* Question Number */}
            <div className="flex items-center bg-dark-700/50 px-3 py-1 rounded-lg">
              <Hash className="w-4 h-4 text-blue-400 mr-1" />
              <span className="font-bold text-white text-lg">
                {question.questionNumber}
              </span>
            </div>
            
            {/* Status Badge */}
            {question.status === 'solved' ? (
              <div className="flex items-center bg-green-900/30 text-green-300 px-3 py-1 rounded-full text-sm border border-green-500/30">
                <CheckCircle className="w-3 h-3 mr-1" />
                Solved
              </div>
            ) : (
              <div className="flex items-center bg-orange-900/30 text-orange-300 px-3 py-1 rounded-full text-sm border border-orange-500/30">
                <AlertCircle className="w-3 h-3 mr-1" />
                Need Retry
              </div>
            )}

            {/* Favorite Star */}
            {question.isFavorite && (
              <div className="bg-pink-900/30 border border-pink-500/30 rounded-full p-1">
                <Heart className="w-4 h-4 text-pink-400 fill-current" />
              </div>
            )}

            {/* Attempts Counter */}
            <div className="bg-purple-900/30 text-purple-300 px-2 py-1 rounded-lg text-xs border border-purple-500/30">
              {question.attempts} attempt{question.attempts !== 1 ? 's' : ''}
            </div>
          </div>

          {/* Note Section */}
          {question.note && (
            <div className="mb-4">
              <div className="bg-yellow-900/20 border-l-4 border-yellow-500 p-4 rounded-r-lg">
                <div className="flex items-start justify-between">
                  <p className="text-yellow-100 text-sm leading-relaxed flex-1">
                    {isExpanded || question.note.length <= 100 
                      ? question.note 
                      : `${question.note.substring(0, 100)}...`}
                  </p>
                  {question.note.length > 100 && (
                    <button
                      onClick={() => setIsExpanded(!isExpanded)}
                      className="ml-2 flex items-center text-yellow-400 hover:text-yellow-300 text-xs"
                    >
                      {isExpanded ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Timestamp */}
          <div className="flex items-center gap-4 text-xs text-dark-400">
            <div className="flex items-center">
              <Calendar className="w-3 h-3 mr-1" />
              <span>Added: {date} at {time}</span>
            </div>
            {isUpdated && (
              <div className="flex items-center">
                <RotateCcw className="w-3 h-3 mr-1" />
                <span>Updated: {formatDate(question.updatedAt).date}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Section - Action Buttons */}
        <div className="flex items-center gap-2 ml-4 opacity-70 group-hover:opacity-100 transition-opacity">
          {/* Toggle Favorite */}
          <button
            onClick={handleToggleFavorite}
            disabled={isUpdating}
            className={`p-2 rounded-lg transition-all ${
              question.isFavorite
                ? 'bg-pink-900/30 text-pink-400 border border-pink-500/30 hover:bg-pink-900/50'
                : 'bg-dark-700/50 text-dark-300 border border-dark-600 hover:bg-dark-600/50 hover:text-pink-400'
            } ${isUpdating ? 'opacity-50 cursor-not-allowed' : ''}`}
            title={question.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart className={`w-4 h-4 ${question.isFavorite ? 'fill-current' : ''}`} />
          </button>

          {/* Toggle Status */}
          <button
            onClick={handleToggleStatus}
            disabled={isUpdating}
            className={`p-2 rounded-lg transition-all ${
              question.status === 'solved'
                ? 'bg-orange-900/30 text-orange-400 border border-orange-500/30 hover:bg-orange-900/50'
                : 'bg-green-900/30 text-green-400 border border-green-500/30 hover:bg-green-900/50'
            } ${isUpdating ? 'opacity-50 cursor-not-allowed' : ''}`}
            title={question.status === 'solved' ? 'Mark for retry' : 'Mark as solved'}
          >
            {question.status === 'solved' ? (
              <RotateCcw className="w-4 h-4" />
            ) : (
              <CheckCircle className="w-4 h-4" />
            )}
          </button>

          {/* Delete Button */}
          <button
            onClick={handleDelete}
            disabled={isUpdating}
            className={`p-2 rounded-lg bg-red-900/30 text-red-400 border border-red-500/30 hover:bg-red-900/50 transition-all ${
              isUpdating ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            title="Delete question"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Loading Overlay */}
      {isUpdating && (
        <div className="absolute inset-0 bg-dark-900/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-blue-400/30 border-t-blue-400 rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;