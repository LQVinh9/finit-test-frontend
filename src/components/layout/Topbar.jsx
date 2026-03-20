import { Link, useLocation } from 'react-router-dom';
import { ChevronRightIcon } from '@heroicons/react/24/outline';

const routeLabels = {
  '': 'Dashboard',
  products: 'Products',
  categories: 'Categories',
  create: 'Create',
  edit: 'Edit',
  import: 'Import CSV',
};

function getBreadcrumbs(pathname) {
  const parts = pathname.split('/').filter(Boolean);
  const crumbs = [{ label: 'Dashboard', to: '/' }];

  let path = '';
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    path += `/${part}`;
    const isId = /^\d+$/.test(part);
    if (isId) continue;
    crumbs.push({ label: routeLabels[part] || part, to: path });
  }

  return crumbs;
}

export default function Topbar({ title, actions }) {
  const location = useLocation();
  const crumbs = getBreadcrumbs(location.pathname);

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-1">
        {crumbs.map((crumb, idx) => (
          <span key={crumb.to} className="flex items-center gap-1.5">
            {idx > 0 && <ChevronRightIcon className="h-3.5 w-3.5 text-gray-400" />}
            {idx === crumbs.length - 1 ? (
              <span className="text-gray-900 font-medium">{crumb.label}</span>
            ) : (
              <Link to={crumb.to} className="hover:text-primary-600 transition-colors">
                {crumb.label}
              </Link>
            )}
          </span>
        ))}
      </nav>

      {(title || actions) && (
        <div className="flex items-center justify-between mt-2">
          {title && <h1 className="text-xl font-bold text-gray-900">{title}</h1>}
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
    </header>
  );
}
