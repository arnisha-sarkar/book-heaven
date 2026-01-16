"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { deleteCookie, getCookie } from "cookies-next";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // Mobile menu
  const [showProfileMenu, setShowProfileMenu] = useState(false); // Profile dropdown
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const auth = getCookie("user_auth");
    setIsLoggedIn(!!auth);
  }, []);

  const handleLogout = () => {
    deleteCookie("user_auth");
    setIsLoggedIn(false);
    setShowProfileMenu(false);
    window.location.href = "/login";
  };

  return (
    <nav className="bg-[#2D373D] border-b border-gray-700 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link
              href="/"
              className="text-2xl font-bold text-white flex items-center gap-2"
            >
              <span className="text-3xl">📖</span>
              <span className="hidden sm:block font-serif">Book Haven</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-300 hover:text-white transition"
            >
              Home
            </Link>
            <Link
              href="/exploreBooks"
              className="text-gray-300 hover:text-white transition"
            >
              Explore Books
            </Link>

            {isLoggedIn ? (
              <div className="flex items-center gap-6">
                <Link
                  href="/addBooks"
                  className="text-gray-300 hover:text-white transition"
                >
                  Add Book
                </Link>

                {/* Profile Avatar with Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="flex items-center focus:outline-none"
                  >
                    <div className="h-9 w-9 rounded-full bg-blue-600 flex items-center justify-center text-white border-2 border-gray-400 hover:border-white transition">
                      <span className="text-lg">👤</span>
                    </div>
                  </button>

                  {/* Profile Dropdown Menu */}
                  {showProfileMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-[#374151] rounded-md shadow-lg py-1 border border-gray-600 animate-in fade-in zoom-in duration-200">
                      <div className="px-4 py-2 text-sm text-gray-400 border-b border-gray-600">
                        My Profile
                      </div>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-gray-700 transition"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <Link
                href="/login"
                className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition font-medium"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button (Hamburger) */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300"
            >
              {isOpen ? "✖" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#2D373D] border-t border-gray-700">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              href="/"
              className="block px-3 py-2 text-gray-300 hover:bg-gray-700 rounded-md"
            >
              Home
            </Link>
            <Link
              href="/exploreBooks"
              className="block px-3 py-2 text-gray-300 hover:bg-gray-700 rounded-md"
            >
              Explore Books
            </Link>

            {isLoggedIn ? (
              <>
                <Link
                  href="/add-book"
                  className="block px-3 py-2 text-gray-300 hover:bg-gray-700 rounded-md"
                >
                  Add Book
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2 text-red-400 font-semibold"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="block px-3 py-2 bg-blue-600 text-white rounded-md text-center"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
