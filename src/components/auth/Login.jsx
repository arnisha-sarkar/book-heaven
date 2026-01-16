"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { setCookie } from "cookies-next";
import Link from "next/link"; // Link ইমপোর্ট করতে ভুলবেন না
import { loginUser } from "@/actions/server/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const dataToSend = {
      email: email,
      password: password,
    };

    try {
      const res = await loginUser(dataToSend);

      if (res.success) {
        router.push("/");
        router.refresh();
        window.location.href = "/exploreBooks";
      } else {
        setError(res.message);
      }
    } catch (err) {
      setError("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen bg-[#20272B] flex items-center justify-center px-4">
      <div className="bg-[#2D373D] p-8 rounded-xl shadow-2xl w-full max-w-md border border-gray-700">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Login</h1>
          <p className="text-gray-400 text-sm">Welcome back to Book Haven</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-500 text-sm p-3 rounded mb-6 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-gray-300 text-sm mb-2">Email</label>
            <input
              type="email"
              value={email}
              required
              autoComplete="email"
              className="w-full bg-[#20272B] border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
              placeholder="admin@dev.com"
              onChange={(e) => setEmail(e.target.value)}
              suppressHydrationWarning
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm mb-2">Password</label>
            <input
              type="password"
              required
              className="w-full bg-[#20272B] border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
              placeholder="password123"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg mt-4 transition-all"
          >
            Sign In
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-400">
          {" Don't have a new account?"}
          <Link
            href="/register"
            className="text-blue-500 hover:text-blue-400 font-semibold transition-colors underline underline-offset-4"
          >
            Register here.?
          </Link>
        </div>
      </div>
    </div>
  );
}
