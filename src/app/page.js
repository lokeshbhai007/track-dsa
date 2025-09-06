"use client";

import React, { useState, useEffect } from "react";
import { BookOpen, TrendingUp } from "lucide-react";
import QuestionForm from "@/components/QuestionForm";
import QuestionCard from "@/components/QuestionCard";
import StatsCards from "@/components/StatsCards";
import SearchFilter from "@/components/SearchFilter";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function Home() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");

  // Fetch questions from API
  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (searchTerm) params.append("search", searchTerm);
      if (filter !== "all") params.append("filter", filter);

      const response = await fetch(`/api/questions?${params}`);
      const data = await response.json();

      if (data.success) {
        setQuestions(data.data);
      } else {
        setError(data.error || "Failed to fetch questions");
      }
    } catch (error) {
      setError("Failed to fetch questions");
      console.error("Error fetching questions:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [searchTerm, filter]);

  // Add new question
  const handleAddQuestion = async (questionData) => {
    try {
      const response = await fetch("/api/questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(questionData),
      });

      const data = await response.json();

      if (data.success) {
        fetchQuestions(); // Refresh the list
        return { success: true, message: data.message };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      console.error("Error adding question:", error);
      return { success: false, error: "Failed to add question" };
    }
  };

  // Update question
  const handleUpdateQuestion = async (id, updates) => {
    try {
      const response = await fetch(`/api/questions/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updates),
      });

      const data = await response.json();

      if (data.success) {
        fetchQuestions(); // Refresh the list
      } else {
        setError(data.error || "Failed to update question");
      }
    } catch (error) {
      console.error("Error updating question:", error);
      setError("Failed to update question");
    }
  };

  // Delete question
  const handleDeleteQuestion = async (id) => {
    try {
      const response = await fetch(`/api/questions/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (data.success) {
        fetchQuestions(); // Refresh the list
      } else {
        setError(data.error || "Failed to delete question");
      }
    } catch (error) {
      console.error("Error deleting question:", error);
      setError("Failed to delete question");
    }
  };

  // Calculate stats
  const stats = {
    total: questions.length,
    solved: questions.filter((q) => q.status === "solved").length,
    retry: questions.filter((q) => q.status === "retry").length,
    favorites: questions.filter((q) => q.isFavorite).length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5"></div>

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}

        <div className="text-center mb-12 animate-fadeIn">
          {/* <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl glow-blue">
              <BookOpen className="text-white" size={32} />
            </div>
          </div> */}
          <h1 className="text-5xl mt-6 font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-3">
            Question Tracker
          </h1>
          <p className="text-dark-300 text-lg max-w-2xl mx-auto">
            Master your practice questions with intelligent tracking, notes, and
            progress analytics
          </p>

          <div className="mt-6 inline-flex items-center glass rounded-full px-4 py-2">
            <TrendingUp className="text-green-400 mr-2" size={16} />
            <span className="text-sm text-dark-200">
              {stats.total > 0 &&
                `${Math.round(
                  (stats.solved / stats.total) * 100
                )}% Success Rate`}
            </span>
          </div>
        </div>
        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-900/50 border border-red-500 rounded-lg text-red-300 animate-fadeIn">
            {error}
          </div>
        )}

        {/* Stats Cards */}
        <StatsCards stats={stats} />

        {/* Add Question Form */}
        <QuestionForm onSubmit={handleAddQuestion} />

        {/* Search and Filter */}
        <div id="questions-section">
          <SearchFilter
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filter={filter}
            setFilter={setFilter}
          />
        </div>

        {/* Questions List */}
        <div className="space-y-6">
          {loading ? (
            <LoadingSpinner />
          ) : questions.length === 0 ? (
            <div className="text-center py-20 glass rounded-2xl">
              <div className="mb-6">
                <BookOpen className="mx-auto text-dark-400" size={64} />
              </div>
              <h3 className="text-2xl font-bold text-dark-200 mb-3">
                No questions found
              </h3>
              <p className="text-dark-400 mb-6">
                {searchTerm || filter !== "all"
                  ? "Try adjusting your search terms or filters."
                  : "Start your learning journey by adding your first question above."}
              </p>
              {(searchTerm || filter !== "all") && (
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setFilter("all");
                  }}
                  className="btn-primary px-6 py-2 rounded-lg font-medium"
                >
                  Clear Filters
                </button>
              )}
            </div>
          ) : (
            <div className="grid gap-6">
              {questions.map((question, index) => (
                <div
                  key={question._id}
                  className="animate-fadeIn"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <QuestionCard
                    question={question}
                    onUpdate={handleUpdateQuestion}
                    onDelete={handleDeleteQuestion}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-20 text-center text-dark-400">
          <div className="h-px bg-gradient-to-r from-transparent via-dark-600 to-transparent mb-8"></div>
          {/* <p className="mb-2">Built with Next.js 15, MongoDB & Tailwind CSS</p>
          <p className="text-sm">Empowering your learning journey 🚀</p> */}
        </footer>
      </div>
    </div>
  );
}
