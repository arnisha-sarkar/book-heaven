"use client";

import React, { useState } from "react";

const ReadingProgress = () => {
  const [booksRead, setBooksRead] = useState(0);
  const targetBooks = 5;
  const progressPercentage = (booksRead / targetBooks) * 100;

  return (
    <section className="py-12 px-4 max-w-5xl mx-auto">
      {/* --- Section Header --- */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
          Personal Growth Hub
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
          Track your reading journey, hit your monthly goals, and unlock
          exclusive digital badges. Reading consistently is the best way to
          expand your horizons.
        </p>
      </div>

      <div className="flex justify-center">
        {/* --- Challenge Card --- */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl p-6 md:p-8 w-full max-w-md border border-slate-100 dark:border-slate-800">
          <div className="text-center mb-8">
            <div className="inline-block text-5xl mb-4 animate-bounce">🏆</div>
            <h3 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white mb-1">
              Monthly Challenge
            </h3>
            <span className="text-indigo-600 font-semibold text-sm tracking-wide uppercase">
              January 2026
            </span>
          </div>

          {/* Progress Bar */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <span className="text-sm font-bold text-slate-500">
                Your Progress
              </span>
              <span className="text-lg font-black text-indigo-600">
                {Math.round(progressPercentage)}%
              </span>
            </div>

            <div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                style={{ width: `${progressPercentage}%` }}
                className="h-full bg-indigo-600 transition-all duration-700 ease-out"
              />
            </div>

            <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
              <span>{booksRead} Read</span>
              <span>Target: {targetBooks}</span>
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={() =>
              setBooksRead((prev) => Math.min(prev + 1, targetBooks))
            }
            className="w-full mt-8 bg-slate-900 dark:bg-indigo-600 hover:opacity-90 text-white font-bold py-4 rounded-2xl transition-all active:scale-95 shadow-lg"
          >
            {booksRead === targetBooks
              ? "Goal Reached! 🎉"
              : "Add Completed Book"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default ReadingProgress;
