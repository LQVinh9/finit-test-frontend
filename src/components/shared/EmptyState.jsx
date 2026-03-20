import { InboxIcon } from '@heroicons/react/24/outline';

export default function EmptyState({ title = 'No results found', description, action }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] gap-4 text-center">
      <InboxIcon className="h-12 w-12 text-gray-300" />
      <div>
        <p className="text-base font-medium text-gray-900">{title}</p>
        {description && <p className="mt-1 text-sm text-gray-500">{description}</p>}
      </div>
      {action}
    </div>
  );
}
