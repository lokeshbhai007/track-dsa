'use client';

import React, { useState } from 'react';
import { Plus, Heart, Send, Sparkles } from 'lucide-react';

const QuestionForm = ({ onSubmit }) => {
  const [questionNumber, setQuestionNumber] = useState('');
  const [note, setNote] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!questionNumber.trim()) {
      setMessage('Please enter a question number');
      return;
    }

    setIsSubmitting(true);
    setMessage('');

    try {
      const result = await onSubmit({
        questionNumber: questionNumber.trim(),
        note: note.trim(),
        isFavorite
      });

      if (result.success) {
        setQuestionNumber('');
        setNote('');
        setIsFavorite(false);
        setMessage(result.message || 'Question added successfully!');
      } else {
        setMessage(result.error || 'Failed to add question');
      }
    } catch (error) {
      setMessage('An error occurred while adding the question');
    } finally {
      setIsSubmitting(false);
    }

    // Clear message after 3 seconds
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="mb-12 animate-fadeIn" style={{ animationDelay: '0.2s' }}>
      <div className="glass rounded-3xl p-8 border border-white/10 card-hover">
        <div className="flex items-center mb-6">
          <div className="p-2 bg-gradient-to-r from-emerald-600 to-blue-600 rounded-xl mr-3">
            <Plus className="text-white" size={20} />
          </div>
          <h2 className="text-2xl font-bold text-white">Add New Question</h2>
          <Sparkles className="ml-2 text-yellow-400" size={20} />
        </div>
        
        <div className="space-y-6">
          {/* Question Number Input */}
          <div>
            <label htmlFor="questionNumber" className="block text-sm font-medium text-dark-200 mb-3">
              Question Number *
            </label>
            <input
              type="text"
              id="questionNumber"
              value={questionNumber}
              onChange={(e) => setQuestionNumber(e.target.value)}
              className="w-full px-4 py-3 bg-dark-800/50 border border-dark-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-white placeholder-dark-400"
              placeholder="e.g., Q1, Problem 5, Exercise 2.3"
              required
              disabled={isSubmitting}
            />
          </div>

          {/* Note Input */}
          <div>
            <label htmlFor="note" className="block text-sm font-medium text-dark-200 mb-3">
              Note (Optional)
            </label>
            <textarea
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 bg-dark-800/50 border border-dark-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-white placeholder-dark-400 resize-none"
              placeholder="Add a note if you need to retry this question later..."
              disabled={isSubmitting}
            />
            <div className="flex items-center mt-2 text-xs">
              <div className="flex items-center mr-6">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                <span className="text-dark-300">No note = Solved ✓</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-orange-400 rounded-full mr-2"></div>
                <span className="text-dark-300">With note = Need Retry ⟲</span>
              </div>
            </div>
          </div>

          {/* Favorite Toggle and Submit Button */}
          <div className="flex items-center justify-between pt-4">
            <button
              type="button"
              onClick={() => setIsFavorite(!isFavorite)}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                isFavorite
                  ? 'bg-pink-600/20 text-pink-300 border border-pink-500/30'
                  : 'bg-dark-700/50 text-dark-300 border border-dark-600 hover:bg-dark-600/50'
              }`}
              disabled={isSubmitting}
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
              <span className="font-medium">Mark as Favorite</span>
            </button>

            <button
              type="submit"
              onClick={handleSubmit}
              disabled={isSubmitting || !questionNumber.trim()}
              className={`flex items-center space-x-3 px-8 py-3 rounded-xl font-medium transition-all ${
                isSubmitting || !questionNumber.trim()
                  ? 'bg-dark-600 text-dark-400 cursor-not-allowed'
                  : 'btn-primary text-white hover:glow-blue'
              }`}
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Adding...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Submit Question</span>
                </>
              )}
            </button>
          </div>

          {/* Message Display */}
          {message && (
            <div className={`p-4 rounded-xl border animate-fadeIn ${
              message.includes('success') || message.includes('updated')
                ? 'bg-green-900/30 border-green-500/30 text-green-300'
                : 'bg-red-900/30 border-red-500/30 text-red-300'
            }`}>
              <div className="flex items-center">
                {message.includes('success') || message.includes('updated') ? (
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                ) : (
                  <div className="w-2 h-2 bg-red-400 rounded-full mr-3"></div>
                )}
                <span className="text-sm">{message}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuestionForm;