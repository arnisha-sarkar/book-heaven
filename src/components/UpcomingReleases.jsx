"use client";

import React, { useState } from "react";

// Sample Data
const UPCOMING_BOOKS = [
  {
    id: 1,
    title: "The Silent Forest",
    author: "Elena Gilbert",
    releaseDate: "2026-02-15T00:00:00",
    description: "A thrilling mystery set in the heart of an ancient woodland.",
    image:
      "https://images.unsplash.com/photo-1589998059171-988d887df646?q=80&w=300&h=450&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Future of AI",
    author: "Dr. Marcus Chen",
    releaseDate: "2026-03-01T00:00:00",
    description:
      "An insightful look into how intelligence will evolve by 2050.",
    image:
      "https://images.unsplash.com/photo-1589998059171-988d887df646?q=80&w=300&h=450&auto=format&fit=crop",
  },
];

const UpcomingReleases = () => {
  const [email, setEmail] = useState("");
  const [notified, setNotified] = useState(false);

  const handleNotify = (e) => {
    e.preventDefault();
    if (email) {
      setNotified(true);
      setEmail("");
      // Reset success message after 3 seconds
      setTimeout(() => setNotified(false), 3000);
    }
  };

  return (
    <section className="w-full py-20 px-4  transition-colors">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">
            Upcoming Releases
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-xl">
            Be the first to know! Get a sneak peek at the most anticipated books
            arriving soon on our platform.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {UPCOMING_BOOKS.map((book) => (
            <div
              key={book.id}
              className="group bg-slate-50 dark:bg-slate-900 rounded-[2rem] overflow-hidden flex flex-col md:flex-row border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all duration-500"
            >
              {/* Book Cover */}
              <div className="relative w-full md:w-48 h-72 md:h-auto overflow-hidden">
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                  Coming Soon
                </div>
              </div>

              {/* Content Details */}
              <div className="p-8 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-indigo-600 transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-indigo-600 dark:text-indigo-400 font-medium text-sm mb-4 italic">
                    by {book.author}
                  </p>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
                    {book.description}
                  </p>
                </div>

                {/* Notify Form */}
                <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
                  <form
                    onSubmit={handleNotify}
                    className="flex flex-col sm:flex-row gap-2"
                  >
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
                      required
                    />
                    <button
                      type="submit"
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl text-sm font-bold transition-all active:scale-95 whitespace-nowrap"
                    >
                      {notified ? "Got it! ✅" : "Notify Me"}
                    </button>
                  </form>
                  <p className="text-[10px] text-slate-400 mt-3 uppercase tracking-tighter">
                    Expected Release:{" "}
                    {new Date(book.releaseDate).toLocaleDateString("en-US", {
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpcomingReleases;
