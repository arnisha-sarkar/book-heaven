"use client";
import React, { useState } from "react";
import { Poppins } from "next/font/google";
// import { postBook } from "@/actions/server/books"; // Ensure this file exists
import { useRouter } from "next/navigation";

const poppins = Poppins({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
});

const AddBook = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    price: "",
    category: "",
    imageUrl: "",
    description: "",
    stockStatus: "In Stock",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await postBook(formData);
      if (result?.success) {
        alert("Success! Book added to the collection.");
        router.push("/explore-books"); // Success hole explore page e jabe
      } else {
        alert("Error: " + result?.message);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`${poppins.className} min-h-screen bg-[#20272B] py-12 px-4`}
    >
      <div className="max-w-3xl mx-auto bg-[#2D373D] rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-wider">
            Add New Book 📚
          </h1>
          <p className="text-white text-sm mt-1">
            Fill in the details to list a new book
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Title */}
            <div>
              <label className="block text-gray-400 text-sm font-semibold mb-2">
                Book Title
              </label>
              <input
                type="text"
                name="title"
                required
                className="w-full bg-[#20272B] border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all"
                placeholder="Ex: Atomic Habits"
                onChange={handleChange}
              />
            </div>

            {/* Author */}
            <div>
              <label className="block text-gray-400 text-sm font-semibold mb-2">
                Author Name
              </label>
              <input
                type="text"
                name="author"
                required
                className="w-full bg-[#20272B] border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all"
                placeholder="Ex: James Clear"
                onChange={handleChange}
              />
            </div>

            {/* Price */}
            <div>
              <label className="block text-gray-400 text-sm font-semibold mb-2">
                Price (BDT)
              </label>
              <input
                type="number"
                name="price"
                required
                className="w-full bg-[#20272B] border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all"
                placeholder="Ex: 550"
                onChange={handleChange}
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-gray-400 text-sm font-semibold mb-2">
                Category
              </label>
              <select
                name="category"
                required
                className="w-full bg-[#20272B] border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all"
                onChange={handleChange}
              >
                <option value="">Select Category</option>
                <option value="Thriller">Thriller</option>
                <option value="Classic">Classic</option>
                <option value="Sci-Fi">Sci-Fi</option>
                <option value="Self-Help">Self-Help</option>
                <option value="Finance">Finance</option>
              </select>
            </div>
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-gray-400 text-sm font-semibold mb-2">
              Cover Image URL
            </label>
            <input
              type="url"
              name="imageUrl"
              required
              className="w-full bg-[#20272B] border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all"
              placeholder="https://images.unsplash.com/..."
              onChange={handleChange}
            />
          </div>

          {/* Stock Status */}
          <div>
            <label className="block text-gray-400 text-sm font-semibold mb-2">
              Stock Status
            </label>
            <div className="flex gap-4">
              <label className="flex items-center text-gray-300">
                <input
                  type="radio"
                  name="stockStatus"
                  value="In Stock"
                  checked={formData.stockStatus === "In Stock"}
                  onChange={handleChange}
                  className="mr-2"
                />{" "}
                In Stock
              </label>
              <label className="flex items-center text-gray-300">
                <input
                  type="radio"
                  name="stockStatus"
                  value="Out of Stock"
                  checked={formData.stockStatus === "Out of Stock"}
                  onChange={handleChange}
                  className="mr-2"
                />{" "}
                Out of Stock
              </label>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-400 text-sm font-semibold mb-2">
              Description
            </label>
            <textarea
              name="description"
              rows="4"
              required
              className="w-full bg-[#20272B] border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all"
              placeholder="Write a short summary of the book..."
              onChange={handleChange}
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg ${
              loading ? "opacity-50 cursor-not-allowed" : "hover:-translate-y-1"
            }`}
          >
            {loading ? "Adding Book..." : "🚀 Add Book to Haven"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBook;
