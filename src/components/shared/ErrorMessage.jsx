import { ExclamationTriangleIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] gap-4 text-center">
      <ExclamationTriangleIcon className="h-12 w-12 text-red-400" />
      <div>
        <p className="text-base font-medium text-gray-900">Something went wrong</p>
        <p className="mt-1 text-sm text-gray-500">{message || 'An unexpected error occurred.'}</p>
      </div>
      {onRetry && (
        <button onClick={onRetry} className="btn-secondary">
          <ArrowPathIcon className="h-4 w-4" />
          Try again
        </button>
      )}
    </div>
  );
}
