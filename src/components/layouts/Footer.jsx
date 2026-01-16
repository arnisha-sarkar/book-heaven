import Link from "next/link";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const Footer = () => {
  return (
    <footer
      className={`${poppins.className} bg-[#20272B] text-gray-300 border-t border-gray-700 pt-12 pb-6`}
    >
      <div className="md:w-11/12 mx-auto px-4 lg:px-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Section 1: About/Logo */}
          <div className="space-y-4">
            <Link
              href="/"
              className="text-2xl font-bold text-blue-500 flex items-center gap-2"
            >
              <span>📖</span> Book Haven
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Your favorite books are now in one place. Find your next favorite
              book from our vast collection.
            </p>
          </div>

          {/* Section 2: Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-blue-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/books" className="hover:text-blue-400 transition">
                  Explore Books
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-blue-400 transition">
                  Login
                </Link>
              </li>
              <li>
                <Link
                  href="/add-book"
                  className="hover:text-blue-400 transition"
                >
                  Add New Book
                </Link>
              </li>
            </ul>
          </div>

          {/* Section 3: Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="hover:text-blue-400 transition">
                  Fiction
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-blue-400 transition">
                  Programming
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-blue-400 transition">
                  Biography
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-blue-400 transition">
                  Sci-Fi
                </Link>
              </li>
            </ul>
          </div>

          {/* Section 4: Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-4">Join Newsletter</h3>
            <p className="text-xs text-gray-400 mb-4">
              Subscribe to receive updates on new books.
            </p>
            <form className="flex flex-col space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                suppressHydrationWarning={true}
                className="bg-[#2D373D] border border-gray-600 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 text-white"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-sm font-medium transition">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Dev App. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
