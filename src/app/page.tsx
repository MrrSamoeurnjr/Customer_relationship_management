// import Image from "next/image";

// export default function Home() {
//   return (
//     <h1 className="text-3xl font-bold underline">
//       Hello world!
//     </h1>
//   );
// }
// import { redirect } from 'next/navigation';
// import { getServerSession } from 'next-auth';
// import { authOptions } from './api/auth/[...nextauth]/route';

// export default async function Home() {
//   const session = await getServerSession(authOptions);

//   if (session) {
//     redirect('/dashboard'); // Redirect to dashboard if authenticated
//   }
//   redirect('/login'); // Redirect to login if unauthenticated
// }

import Link from 'next/link';
import { getServerSession } from 'next-auth';
import { authOptions } from './api/auth/[...nextauth]/route';
import { redirect } from 'next/navigation'; // <-- Add this import

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (session) {
    // If authenticated, redirect to dashboard
    redirect('/dashboard');
  }

  // If unauthenticated, show landing page with login and signup options
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md text-center w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6">Welcome to CRM App</h1>
        <p className="mb-6">Manage your customer relationships efficiently.</p>
        <div className="space-x-4">
          <Link
            href="/login"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Log In
          </Link>
          <Link
            href="/signup"
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
