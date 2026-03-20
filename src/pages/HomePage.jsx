import { Link } from 'react-router-dom';
import {
  ShoppingBagIcon,
  TagIcon,
  ArrowUpTrayIcon,
  ExclamationTriangleIcon,
  PlusIcon,
} from '@heroicons/react/24/outline';
import { usePagedProducts } from '../hooks/useProducts';
import { useAllCategories } from '../hooks/useCategories';
import Topbar from '../components/layout/Topbar';
import { formatCurrency, formatDate } from '../utils/formatters';
import { LOW_STOCK_THRESHOLD } from '../constants';
import LoadingSpinner from '../components/shared/LoadingSpinner';

function StatCard({ label, value, icon: Icon, color, isLoading }) {
  return (
    <div className="card p-5 flex items-center gap-4">
      <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${color}`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        {isLoading ? (
          <div className="h-6 w-16 bg-gray-200 rounded animate-pulse mt-1" />
        ) : (
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        )}
      </div>
    </div>
  );
}

export default function HomePage() {
  const { data: allProducts, isLoading: loadingProducts } = usePagedProducts({ pageNumber: 1, pageSize: 5 });
  const { data: categories, isLoading: loadingCategories } = useAllCategories();

  const totalProducts = allProducts?.totalCount ?? 0;
  const totalCategories = categories?.length ?? 0;
  const lowStockItems = allProducts?.items?.filter((p) => p.stock < LOW_STOCK_THRESHOLD).length ?? 0;
  const activeProducts = allProducts?.items?.filter((p) => p.isActive).length ?? 0;

  return (
    <div>
      <Topbar title="Dashboard" />
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Products"
            value={totalProducts}
            icon={ShoppingBagIcon}
            color="bg-primary-600"
            isLoading={loadingProducts}
          />
          <StatCard
            label="Total Categories"
            value={totalCategories}
            icon={TagIcon}
            color="bg-emerald-500"
            isLoading={loadingCategories}
          />
          <StatCard
            label="Active Products"
            value={activeProducts}
            icon={ShoppingBagIcon}
            color="bg-sky-500"
            isLoading={loadingProducts}
          />
          <StatCard
            label="Low Stock Items"
            value={lowStockItems}
            icon={ExclamationTriangleIcon}
            color="bg-amber-500"
            isLoading={loadingProducts}
          />
        </div>

        {/* Quick actions */}
        <div className="card p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">Quick Actions</h2>
          <div className="flex flex-wrap gap-3">
            <Link to="/products/create" className="btn-primary">
              <PlusIcon className="h-4 w-4" /> Add Product
            </Link>
            <Link to="/categories/create" className="btn-secondary">
              <PlusIcon className="h-4 w-4" /> Add Category
            </Link>
            <Link to="/products/import" className="btn-secondary">
              <ArrowUpTrayIcon className="h-4 w-4" /> Import CSV
            </Link>
          </div>
        </div>

        {/* Recent products */}
        <div className="card">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-700">Recent Products</h2>
            <Link to="/products" className="text-sm text-primary-600 hover:underline">
              View all
            </Link>
          </div>
          {loadingProducts ? (
            <div className="flex items-center justify-center py-12">
              <LoadingSpinner />
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {allProducts?.items?.slice(0, 5).map((product) => (
                <div key={product.id} className="px-5 py-3 flex items-center justify-between hover:bg-gray-50">
                  <div>
                    <Link
                      to={`/products/${product.id}`}
                      className="text-sm font-medium text-gray-900 hover:text-primary-600"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs text-gray-400">{product.categoryName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">{formatCurrency(product.price)}</p>
                    <p className="text-xs text-gray-400">{formatDate(product.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
