import { NextResponse } from "next/server"; // এটি নিশ্চিত করুন
import { cookies } from "next/headers";

export function middleware(request) {
  const authCookie = request.cookies.get("user_auth");
  const { pathname } = request.nextUrl;

  // যে পেজগুলো আপনি প্রোটেক্ট করতে চান (যেমন /items বা /add-item)
  const protectedRoutes = ["/items", "/add-item"];

  if (protectedRoutes.some((route) => pathname.startsWith(route))) {
    if (!authCookie) {
      // লগইন না থাকলে লগইন পেজে পাঠিয়ে দিবে
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

// কোন কোন পাথে মিডলওয়্যার চেক করবে তার কনফিগারেশন
export const config = {
  matcher: ["/items/:path*", "/add-item/:path*"],
};
