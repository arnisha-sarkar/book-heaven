"use client";

import React from "react";

const BestSelling = () => {
  // Static data for your authors
  const authors = [
    {
      id: 1,
      name: "James Clear",
      signatureBook: "Atomic Habits",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&h=200&auto=format&fit=crop",
      totalSales: "2M+ Copies",
    },
    {
      id: 2,
      name: "Elif Shafak",
      signatureBook: "The Forty Rules of Love",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&h=200&auto=format&fit=crop",
      totalSales: "1.5M+ Copies",
    },
    {
      id: 3,
      name: "Mark Manson",
      signatureBook: "The Subtle Art of Not Giving a F*ck",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&auto=format&fit=crop",
      totalSales: "3M+ Copies",
    },
    {
      id: 4,
      name: "Colleen Hoover",
      signatureBook: "It Ends with Us",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&h=200&auto=format&fit=crop",
      totalSales: "5M+ Copies",
    },
  ];

  return (
    <section className="w-full py-20 px-4  transition-colors">
      <div className="max-w-6xl mx-auto">
        {/* --- Section Header --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-4 tracking-tighter uppercase italic">
              Best Selling Authors
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              Meet the brilliant minds behind the world's most-read stories and
              life-changing ideas.
            </p>
          </div>
          <button className="text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-widest text-sm hover:underline">
            View All Authors →
          </button>
        </div>

        {/* --- Authors Grid --- */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {authors.map((author) => (
            <div
              key={author.id}
              className="group flex flex-col items-center text-center"
            >
              {/* Circular Image with Animated Border */}
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600 to-purple-500 rounded-full scale-105 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
                <div className="relative w-32 h-32 md:w-44 md:h-44 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl z-10 transition-transform duration-500 group-hover:scale-105">
                  <img
                    src={author.image}
                    alt={author.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                {/* Badge for Best Seller */}
                <div className="absolute bottom-2 right-2 md:bottom-4 md:right-4 bg-yellow-500 text-black text-[10px] font-black px-2 py-1 rounded-md z-20 shadow-lg">
                  #1 BESTSELLER
                </div>
              </div>

              {/* Author Details */}
              <div className="space-y-1">
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                  {author.name}
                </h3>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-tighter">
                  Signature:{" "}
                  <span className="text-slate-600 dark:text-slate-300 tracking-normal capitalize italic">
                    {author.signatureBook}
                  </span>
                </p>
                <div className="pt-2">
                  <span className="text-[10px] bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-3 py-1 rounded-full font-bold">
                    {author.totalSales}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSelling;
