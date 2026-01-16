"use client";
import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

const BookDetails = () => {
  const params = useParams();
  const id = params.id;

  const books = [
    {
      _id: "1",
      title: "The Silent Patient",
      author: "Alex Michaelides",
      price: 480,
      category: "Thriller",
      imageUrl:
        "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600",
      description:
        "A shocking psychological thriller about a woman's act of violence against her husband.",
      stockStatus: "In Stock",
    },
    {
      _id: "2",
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      price: 350,
      category: "Finance",
      imageUrl:
        "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=600",
      description:
        "It advocates the importance of financial literacy and building wealth through assets.",
      stockStatus: "In Stock",
    },
    {
      _id: "3",
      title: "1984",
      author: "George Orwell",
      description:
        "A dystopian social science fiction novel about a futuristic society under surveillance.",
      price: 300,
      category: "Classic",
      imageUrl:
        "https://images.unsplash.com/photo-1614544048536-0d28caf77f41?q=80&w=400",
      stockStatus: "In Stock",
    },
    {
      _id: "4",
      title: "The Power of Now",
      author: "Eckhart Tolle",
      description:
        "A guide to spiritual enlightenment through the practice of living in the present moment.",
      price: 400,
      category: "Spirituality",
      imageUrl:
        "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=400",
      stockStatus: "In Stock",
    },
    {
      _id: "5",
      title: "Atomic Habits",
      author: "James Clear",
      description:
        "An easy and proven way to build good habits and break bad ones.",
      price: 550,
      category: "Self-Help",
      imageUrl:
        "https://images.unsplash.com/photo-1543004471-2401f3e1c625?q=80&w=400",
      stockStatus: "In Stock",
    },
    {
      _id: "6",
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      description:
        "A classic novel exploring themes of wealth, love, and the American Dream.",
      price: 320,
      category: "Classic",
      imageUrl:
        "https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=400",
      stockStatus: "Out of Stock",
    },
    {
      _id: "7",
      title: "Thinking, Fast and Slow",
      author: "Daniel Kahneman",
      description:
        "Explores the two systems that drive the way we think—fast, intuitive, and slow.",
      price: 600,
      category: "Psychology",
      imageUrl:
        "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=400",
      stockStatus: "In Stock",
    },
    {
      _id: "8",
      title: "Dune",
      author: "Frank Herbert",
      description:
        "The epic sci-fi masterpiece set on the desert planet of Arrakis.",
      price: 450,
      category: "Sci-Fi",
      imageUrl:
        "https://images.unsplash.com/photo-1506466010722-395aa2bef877?q=80&w=400",
      stockStatus: "In Stock",
    },
    {
      _id: "9",
      title: "Sapiens",
      author: "Yuval Noah Harari",
      description:
        "A brief history of humankind, from ancient times to the modern age.",
      price: 700,
      category: "History",
      imageUrl:
        "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?q=80&w=400",
      stockStatus: "In Stock",
    },
    {
      _id: "10",
      title: "The Alchemist",
      author: "Paulo Coelho",
      description:
        "A magical story about following your dreams and listening to your heart.",
      price: 280,
      category: "Fiction",
      imageUrl:
        "https://images.unsplash.com/photo-1511108690759-009324a90311?q=80&w=400",
      stockStatus: "In Stock",
    },
    // ... আপনার বাকি ডাটাগুলো এখানে থাকবে
  ];

  const book = books.find((item) => item._id.toString() === id);

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Book not found!
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black py-20 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <Link
          href="/exploreBooks"
          className="text-indigo-600 font-bold mb-8 inline-block hover:underline"
        >
          ← Back to Collection
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Book Image */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <img
              src={book.imageUrl}
              alt={book.title}
              className="relative rounded-[2rem] w-full shadow-2xl object-cover aspect-[3/4]"
            />
          </div>

          {/* Right: Book Details */}
          <div className="space-y-6">
            <span className="bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest">
              {book.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white leading-tight">
              {book.title}
            </h1>
            <p className="text-xl text-slate-500 italic">by {book.author}</p>

            <div className="text-3xl font-black text-indigo-600">
              ৳{book.price}
            </div>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
              {book.description}
            </p>

            <div className="pt-6 flex gap-4">
              <button className="flex-1 bg-slate-900 dark:bg-white text-white dark:text-black py-4 rounded-2xl font-bold uppercase tracking-widest hover:scale-105 transition-transform">
                Buy Now
              </button>
              <button className="p-4 border border-slate-200 dark:border-slate-800 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-900">
                ❤️
              </button>
            </div>

            <div className="pt-4">
              <span className="text-sm font-bold text-emerald-500 uppercase tracking-tighter">
                ● {book.stockStatus}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
