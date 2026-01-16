
Book Haven is a high-performance web application built with Next.js 14 and MongoDB. It allows users to browse a diverse collection of books, manage inventory, and register accounts through a seamless and secure interface.

Setup & Installation
Clone & Install: Clone the repository and run npm install to get all dependencies.

Environment: Create a .env.local file and add your MONGODB_URI.

Run: Execute npm run dev to start the project on localhost:3000.


Navigation: Managed via the Navbar component using next/link for fast, client-side transitions.

Redirection: After successful login, users are automatically redirected from /login to / using router.push("/").

Naming Convention: Used kebab-case for URLs (e.g., /add-book) to ensure SEO friendliness and browser compatibility.

Dynamic Routing: Used [id] folders to handle individual book pages based on MongoDB _id.


The site is designed to be a lightweight but powerful platform for book enthusiasts to manage and explore digital libraries efficiently.

Book Haven is a modern full-stack web application built with Next.js 14 and MongoDB, designed to provide a seamless experience for book enthusiasts. The platform features a secure authentication system that manages user sessions via cookies and performs automatic redirection upon login. It includes a dynamic inventory management system where users can easily list new books through a professional, responsive form.




This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
