import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-gray-800 px-4">
      <div className="text-6xl font-bold text-indigo-600 mb-4">404</div>
      <h1 className="text-4xl font-semibold mb-2">Page Not Found</h1>
      <p className="text-gray-600 mb-8">The page you are looking for doesn&apos;t exist or has been moved.</p>
      <Link href="/" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors">
        Go back home
      </Link>
    </div>
  );
} 