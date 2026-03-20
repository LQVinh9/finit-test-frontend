import { Link } from 'react-router-dom';
import { HomeIcon } from '@heroicons/react/24/outline';

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 text-center">
      <p className="text-8xl font-black text-gray-200">404</p>
      <h1 className="text-xl font-bold text-gray-900">Page not found</h1>
      <p className="text-sm text-gray-500">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn-primary mt-2">
        <HomeIcon className="h-4 w-4" /> Go to Dashboard
      </Link>
    </div>
  );
}
