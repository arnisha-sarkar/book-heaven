import Image from "next/image";
import { Poppins } from "next/font/google";
import Link from "next/link";
const poppins = Poppins({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
});

const Banner = () => {
  return (
    <section
      className={`${poppins.className} bg-[#20272B] text-white min-h-[80vh] flex items-center`}
    >
      <div className="container mx-auto px-6 md:px-12 py-12 flex gap-10 flex-col-reverse md:flex-row items-center justify-between">
        {/* Left Side: Content */}
        <div className="w-full md:w-1/2 space-y-6 text-center md:text-left mt-10 md:mt-0 ">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            The new home for <br />
            <span className="text-blue-500">your reading list.</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-lg mx-auto md:mx-0">
            Track books you’ve read, books you’ve loved, and books that you
            think you could love. Bring your friends and discover new faves.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-semibold transition duration-300">
              Get Started
            </button>
            <Link href={"/exploreBooks"}>
              <button className="border border-gray-600 hover:border-gray-400 px-8 py-3 rounded-md font-semibold transition duration-300">
                Explore Books
              </button>
            </Link>
          </div>
        </div>

        {/* Right Side: Image/Illustration */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end ">
          <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px]">
            <Image
              src={"/assets/banner.avif"}
              alt="Reading illustration"
              fill
              className="object-cover w-full h-full"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
