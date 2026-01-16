"use client";

import Link from "next/link";
import React from "react";
import books from "../components/data/books.json";
const ExploreBooks = () => {
  // 10-ti unique ebong attractive book data
  // const books = [
  //   {
  //     _id: "1",
  //     title: "The Silent Patient",
  //     author: "Alex Michaelides",
  //     description:
  //       "A shocking psychological thriller about a woman's act of violence against her husband.",
  //     price: 480,
  //     category: "Thriller",
  //     imageUrl:
  //       "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=400",
  //     stockStatus: "In Stock",
  //   },
  //   {
  //     _id: "2",
  //     title: "Rich Dad Poor Dad",
  //     author: "Robert Kiyosaki",
  //     description:
  //       "It advocates the importance of financial literacy and building wealth through assets.",
  //     price: 350,
  //     category: "Finance",
  //     imageUrl:
  //       "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=400",
  //     stockStatus: "In Stock",
  //   },
  //   {
  //     _id: "3",
  //     title: "1984",
  //     author: "George Orwell",
  //     description:
  //       "A dystopian social science fiction novel about a futuristic society under surveillance.",
  //     price: 300,
  //     category: "Classic",
  //     imageUrl:
  //       "https://images.unsplash.com/photo-1614544048536-0d28caf77f41?q=80&w=400",
  //     stockStatus: "In Stock",
  //   },
  //   {
  //     _id: "4",
  //     title: "The Power of Now",
  //     author: "Eckhart Tolle",
  //     description:
  //       "A guide to spiritual enlightenment through the practice of living in the present moment.",
  //     price: 400,
  //     category: "Spirituality",
  //     imageUrl:
  //       "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=400",
  //     stockStatus: "In Stock",
  //   },
  //   {
  //     _id: "5",
  //     title: "Atomic Habits",
  //     author: "James Clear",
  //     description:
  //       "An easy and proven way to build good habits and break bad ones.",
  //     price: 550,
  //     category: "Self-Help",
  //     imageUrl:
  //       "https://images.unsplash.com/photo-1543004471-2401f3e1c625?q=80&w=400",
  //     stockStatus: "In Stock",
  //   },
  //   {
  //     _id: "6",
  //     title: "The Great Gatsby",
  //     author: "F. Scott Fitzgerald",
  //     description:
  //       "A classic novel exploring themes of wealth, love, and the American Dream.",
  //     price: 320,
  //     category: "Classic",
  //     imageUrl:
  //       "https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=400",
  //     stockStatus: "Out of Stock",
  //   },
  //   {
  //     _id: "7",
  //     title: "Thinking, Fast and Slow",
  //     author: "Daniel Kahneman",
  //     description:
  //       "Explores the two systems that drive the way we think—fast, intuitive, and slow.",
  //     price: 600,
  //     category: "Psychology",
  //     imageUrl:
  //       "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=400",
  //     stockStatus: "In Stock",
  //   },
  //   {
  //     _id: "8",
  //     title: "Dune",
  //     author: "Frank Herbert",
  //     description:
  //       "The epic sci-fi masterpiece set on the desert planet of Arrakis.",
  //     price: 450,
  //     category: "Sci-Fi",
  //     imageUrl:
  //       "https://images.unsplash.com/photo-1506466010722-395aa2bef877?q=80&w=400",
  //     stockStatus: "In Stock",
  //   },
  //   {
  //     _id: "9",
  //     title: "Sapiens",
  //     author: "Yuval Noah Harari",
  //     description:
  //       "A brief history of humankind, from ancient times to the modern age.",
  //     price: 700,
  //     category: "History",
  //     imageUrl:
  //       "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?q=80&w=400",
  //     stockStatus: "In Stock",
  //   },
  //   {
  //     _id: "10",
  //     title: "The Alchemist",
  //     author: "Paulo Coelho",
  //     description:
  //       "A magical story about following your dreams and listening to your heart.",
  //     price: 280,
  //     category: "Fiction",
  //     imageUrl:
  //       "https://images.unsplash.com/photo-1511108690759-009324a90311?q=80&w=400",
  //     stockStatus: "In Stock",
  //   },
  // ];

  return (
    <section className="min-h-screen py-16 px-4 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic mb-4">
            Our Collection
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            Discover 10 handpicked masterpieces from various genres to ignite
            your imagination.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          {books.map((book) => (
            <div
              key={book._id}
              className="group flex flex-col bg-slate-50 dark:bg-slate-900/40 rounded-[2rem] border border-slate-100 dark:border-slate-800 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              {/* Image Section */}
              <div className="relative aspect-[3/4] overflow-hidden bg-slate-200 dark:bg-slate-800">
                <img
                  src={book.imageUrl}
                  alt={book.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg">
                    {book.category}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 bg-white/90 dark:bg-black/90 backdrop-blur-md text-slate-900 dark:text-white px-4 py-2 rounded-2xl font-black shadow-xl">
                  ৳{book.price}
                </div>
              </div>

              {/* Text Section */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white truncate mb-1">
                  {book.title}
                </h3>
                <p className="text-sm font-semibold text-slate-400 mb-4 italic">
                  by {book.author}
                </p>

                <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-3 mb-6 flex-grow leading-relaxed">
                  {book.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                  <span
                    className={`text-[10px] font-black uppercase ${
                      book.stockStatus === "In Stock"
                        ? "text-emerald-500"
                        : "text-rose-500"
                    }`}
                  >
                    {book.stockStatus}
                  </span>
                  <Link
                    href={`/exploreBooks/${book._id}`}
                    className="text-xs font-black uppercase tracking-widest text-indigo-600 hover:text-indigo-700 transition-colors"
                  >
                    Preview →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreBooks;
