"use client";
import { useState } from "react";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { postUser } from "@/actions/server/auth";
import { useRouter } from "next/navigation";

const poppins = Poppins({
  weight: ["400", "600"],
  subsets: ["latin"],
});

const RegisterForm = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    console.log("Form Data to be sent:", formData);

    try {
      const result = await postUser(formData);
      console.log("Server Response:", result);

      if (result?.acknowledged) {
        alert("Registration successful! Please login.");
        router.push("/login");
      }
    } catch (err) {
      setError("Something went wrong.");
      console.error("Catch Block Error:", err);
    }
  };
  return (
    <div
      className={`${poppins.className} min-h-screen bg-[#20272B] flex items-center justify-center px-4 py-12`}
    >
      <div className="bg-[#2D373D] p-8 rounded-xl shadow-2xl w-full max-w-md border border-gray-700">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2 flex justify-center items-center gap-2">
            <span>📖</span> Join Book Haven
          </h1>
          <p className="text-gray-400 text-sm">
            Enter your details below to create a new account
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-500 text-sm p-3 rounded mb-6 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-1">
              Your Name
            </label>
            <input
              type="text"
              name="name"
              required
              className="w-full bg-[#20272B] border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition-all"
              placeholder="Enter your full name"
              onChange={handleInputChange}
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              className="w-full bg-[#20272B] border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition-all"
              placeholder="example@mail.com"
              onChange={handleInputChange}
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              className="w-full bg-[#20272B] border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition-all"
              placeholder="At least 6 characters"
              onChange={handleInputChange}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg mt-6 transition-colors shadow-lg"
          >
            Create Account
          </button>
        </form>

        {/* Login Link */}
        <div className="mt-8 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-blue-500 hover:underline font-semibold"
          >
            Login here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;
