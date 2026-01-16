"use server";
import { cookies } from "next/headers";
import { dbConnect } from "@/lib/dbConnect"; // নিশ্চিত করুন আপনার ডিবি কানেকশন পাথ ঠিক আছে

// --- রেজিস্ট্রেশন করার ফাংশন ---
export const postUser = async (formData) => {
  try {
    const usersCollection = await dbConnect("users");

    // ডাটাবেসে ইউজার ইনসার্ট করা
    const result = await usersCollection.insertOne({
      name: formData.name,
      email: formData.email,
      password: formData.password, // মনে রাখবেন: প্রোডাকশনে পাসওয়ার্ড হ্যাশ করা উচিত
      createdAt: new Date(),
    });

    return { acknowledged: true, id: result.insertedId };
  } catch (error) {
    console.error("Database Error:", error);
    return { acknowledged: false, message: "Failed to register user" };
  }
};

// --- লগইন করার ফাংশন ---
// --- লগইন করার ফাংশন ---
export const loginUser = async (formData) => {
  const { email, password } = formData;

  const MOCK_EMAIL = "admin@dev.com";
  const MOCK_PASSWORD = "password123";

  // ১. হার্ডকোড চেক (এখানে আপনি await দিয়েছেন, এটা ঠিক আছে)
  if (email === MOCK_EMAIL && password === MOCK_PASSWORD) {
    const cookieStore = await cookies();
    cookieStore.set("user_auth", "true", {
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });
    return { success: true };
  }

  try {
    const usersCollection = await dbConnect("users");
    const user = await usersCollection.findOne({ email, password });

    if (user) {
      // ২. এই জায়গাটিতে ভুল ছিল!
      // এখানেও await দিতে হবে কারণ cookies() এখন প্রমিজ রিটার্ন করে
      const cookieStore = await cookies(); // <--- এখানে await যোগ করুন
      cookieStore.set("user_auth", "true", {
        maxAge: 60 * 60 * 24 * 7,
        path: "/",
      });
      return { success: true };
    }
  } catch (error) {
    console.error("Login database error:", error);
    return { success: false, message: "Database error during login" };
  }

  return { success: false, message: "Invalid email or password!" };
};
