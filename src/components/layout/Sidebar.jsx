import { NavLink } from 'react-router-dom';
import {
  HomeIcon,
  ShoppingBagIcon,
  TagIcon,
  ArrowUpTrayIcon,
} from '@heroicons/react/24/outline';

const navItems = [
  { to: '/', label: 'Dashboard', icon: HomeIcon, end: true },
  { to: '/products', label: 'Products', icon: ShoppingBagIcon },
  { to: '/categories', label: 'Categories', icon: TagIcon },
  { to: '/products/import', label: 'Import CSV', icon: ArrowUpTrayIcon },
];

export default function Sidebar() {
  return (
    <aside className="fixed top-0 left-0 h-full w-64 bg-gray-900 flex flex-col z-30">
      <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-700">
        <div className="h-8 w-8 rounded-lg bg-primary-600 flex items-center justify-center">
          <ShoppingBagIcon className="h-5 w-5 text-white" />
        </div>
        <span className="text-white font-semibold text-lg">ProductHub</span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            <Icon className="h-5 w-5 flex-shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-4 py-4 border-t border-gray-700">
        <p className="text-xs text-gray-500">Product Catalog System</p>
        <p className="text-xs text-gray-600 mt-0.5">v1.0.0</p>
      </div>
    </aside>
  );
}
