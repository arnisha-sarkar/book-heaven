// export const authOptions = {
//   // Configure one or more authentication providers
//   providers: [
//     CredentialsProvider({
//       name: "Credentials",
//       credentials: {
//         username: { label: "Username", type: "text", placeholder: "jsmith" },
//         password: { label: "Password", type: "password" },
//       },
//       async authorize(credentials, req) {
//         {
//           // If you return null then an error will be displayed advising the user to check their details.
//           return null;

//           // You can also Reject this callback with an Error thus the user will be sent to the error page with the error message as a query parameter
//         }
//       },
//     }),
//     // ...add more providers here
//   ],
// };

import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // এখানে আপনার Mock Login লজিক দিন
        const MOCK_EMAIL = "admin@dev.com";
        const MOCK_PASSWORD = "password123";

        if (
          credentials?.email === MOCK_EMAIL &&
          credentials?.password === MOCK_PASSWORD
        ) {
          // লগইন সফল হলে ইউজার অবজেক্ট রিটার্ন করুন
          return { id: "1", name: "Admin User", email: MOCK_EMAIL };
        }

        // লগইন ব্যর্থ হলে null রিটার্ন করুন
        return null;
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET, // এটি .env ফাইলে থাকতে হবে
  pages: {
    signIn: "/login", // আপনার কাস্টম লগইন পেজের পাথ
  },
};
