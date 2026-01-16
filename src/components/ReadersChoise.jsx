"use client";

import React from "react";

const ReadersChoice = () => {
  const topRatedBooks = [
    {
      id: 1,
      title: "The Midnight Library",
      author: "Matt Haig",
      rating: 5,
      comment:
        "A life-changing perspective on the choices we make. Simply masterpiece!",
      image:
        "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=200&h=300&auto=format&fit=crop",
      reviewer: "Alex Johnson",
    },
    {
      id: 2,
      title: "Atomic Habits",
      author: "James Clear",
      rating: 5,
      comment:
        "Small changes truly lead to remarkable results. Highly recommended for everyone.",
      image:
        "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=200&h=300&auto=format&fit=crop",
      reviewer: "Sarah Miller",
    },
    {
      id: 3,
      title: "Project Hail Mary",
      author: "Andy Weir",
      rating: 5,
      comment:
        "The best sci-fi I have read in years. The pacing and humor are perfect!",
      image:
        "https://images.unsplash.com/photo-1614544048536-0d28caf77f41?q=80&w=200&h=300&auto=format&fit=crop",
      reviewer: "Michael Brown",
    },
  ];

  return (
    <section className="w-full py-20 px-4  transition-colors">
      <div className="max-w-6xl mx-auto">
        {/* --- Header --- */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-4 uppercase tracking-tighter">
            Readers' Choice
          </h2>
          <div className="h-1.5 w-20 bg-yellow-500 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            Our community has spoken. Explore the top-rated books that have
            captured the hearts of readers worldwide.
          </p>
        </div>

        {/* --- Cards Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {topRatedBooks.map((book) => (
            <div
              key={book.id}
              className="bg-slate-50 dark:bg-slate-900/50 rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 flex flex-col items-center text-center hover:shadow-2xl hover:shadow-yellow-500/10 transition-all duration-500 group"
            >
              {/* Book Cover */}
              <div className="w-32 h-48 mb-6 shadow-2xl rounded-lg overflow-hidden transform group-hover:scale-110 transition-transform duration-500">
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Rating Stars (Golden) */}
              <div className="flex gap-1 mb-4 text-yellow-500 text-xl">
                {"★"
                  .repeat(book.rating)
                  .split("")
                  .map((star, i) => (
                    <span
                      key={i}
                      className="drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]"
                    >
                      {star}
                    </span>
                  ))}
              </div>

              {/* Book Info */}
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                {book.title}
              </h3>
              <p className="text-sm font-medium text-slate-400 mb-6 italic">
                by {book.author}
              </p>

              {/* Review Comment Box */}
              <div className="relative p-6 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700">
                <span className="absolute -top-3 left-6 text-4xl text-yellow-500 leading-none">
                  “
                </span>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed italic">
                  {book.comment}
                </p>
                <div className="mt-4 text-right text-xs font-bold uppercase tracking-widest text-indigo-500">
                  — {book.reviewer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReadersChoice;
