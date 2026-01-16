"use client";

import React from "react";

const NewArrivals = () => {
  // Static data for new books (last 1 month)
  const newBooks = [
    {
      id: 1,
      title: "The Silent Patient",
      author: "Alex Michaelides",
      price: "$18.00",
      image:
        "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=300&h=450&auto=format&fit=crop",
      tag: "Just In",
    },
    {
      id: 2,
      title: "The Creative Act",
      author: "Rick Rubin",
      price: "$24.50",
      image:
        "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=300&h=450&auto=format&fit=crop",
      tag: "New",
    },
    {
      id: 3,
      title: "Lessons in Chemistry",
      author: "Bonnie Garmus",
      price: "$15.99",
      image:
        "https://images.unsplash.com/photo-1614544048536-0d28caf77f41?q=80&w=300&h=450&auto=format&fit=crop",
      tag: "Just In",
    },
    {
      id: 4,
      title: "Small Things Like These",
      author: "Claire Keegan",
      price: "$12.00",
      image:
        "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=300&h=450&auto=format&fit=crop",
      tag: "New",
    },
  ];

  return (
    <section className="w-full py-16 px-4 ">
      <div className="max-w-7xl mx-auto">
        {/* --- Section Header --- */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
              New Arrivals
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
              Freshly added to our collection this month.
            </p>
          </div>
          <div className="hidden md:flex gap-2">
            <button className="p-3 rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              ←
            </button>
            <button className="p-3 rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              →
            </button>
          </div>
        </div>

        {/* --- Horizontal Scroll / Slider Layout --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 overflow-x-auto pb-8 scrollbar-hide no-scrollbar snap-x">
          {newBooks.map((book) => (
            <div
              key={book.id}
              className="min-w-[240px] md:min-w-[280px] group snap-start"
            >
              <div className="relative aspect-[2/3] rounded-2xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-800">
                {/* Badge */}
                <div className="absolute top-4 left-4 z-20 bg-emerald-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                  {book.tag}
                </div>

                {/* Image */}
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button className="bg-white text-black p-3 rounded-full hover:scale-110 transition-transform">
                    🛒
                  </button>
                  <button className="bg-white text-black p-3 rounded-full hover:scale-110 transition-transform">
                    👁️
                  </button>
                </div>
              </div>

              {/* Book Info */}
              <div className="mt-5 space-y-1">
                <h3 className="font-bold text-slate-900 dark:text-white text-lg truncate">
                  {book.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                  {book.author}
                </p>
                <p className="text-indigo-600 dark:text-indigo-400 font-black pt-1">
                  {book.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
