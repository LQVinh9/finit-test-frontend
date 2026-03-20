import { Link } from 'react-router-dom';
import { PencilIcon, TrashIcon, PhotoIcon } from '@heroicons/react/24/outline';
import StatusBadge from '../shared/StatusBadge';
import { formatCurrency } from '../../utils/formatters';
import { LOW_STOCK_THRESHOLD } from '../../constants';

export default function ProductCard({ product, onDelete }) {
  const isLowStock = product.stock < LOW_STOCK_THRESHOLD;

  return (
    <div className="card hover:shadow-md transition-shadow flex flex-col">
      <div className="relative h-44 bg-gray-100 rounded-t-xl overflow-hidden">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
            onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
          />
        ) : null}
        <div
          className="w-full h-full flex items-center justify-center"
          style={{ display: product.imageUrl ? 'none' : 'flex' }}
        >
          <PhotoIcon className="h-12 w-12 text-gray-300" />
        </div>
        <div className="absolute top-2 right-2">
          <StatusBadge isActive={product.isActive} />
        </div>
        {isLowStock && (
          <div className="absolute bottom-2 left-2">
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
              Low Stock
            </span>
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex-1">
          <p className="text-xs text-gray-400 font-mono mb-1">{product.sku || '—'}</p>
          <Link
            to={`/products/${product.id}`}
            className="text-sm font-semibold text-gray-900 hover:text-primary-600 line-clamp-2 leading-snug"
          >
            {product.name}
          </Link>
          {product.categoryName && (
            <span className="mt-1.5 inline-block px-2 py-0.5 rounded-md bg-primary-50 text-primary-700 text-xs font-medium">
              {product.categoryName}
            </span>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div>
            {product.discountPrice ? (
              <div className="flex items-center gap-1.5">
                <span className="text-base font-bold text-emerald-600">{formatCurrency(product.discountPrice)}</span>
                <span className="text-sm text-gray-400 line-through">{formatCurrency(product.price)}</span>
              </div>
            ) : (
              <span className="text-base font-bold text-gray-900">{formatCurrency(product.price)}</span>
            )}
            <p className={`text-xs mt-0.5 ${isLowStock ? 'text-amber-600 font-medium' : 'text-gray-500'}`}>
              Stock: {product.stock}
            </p>
          </div>

          <div className="flex items-center gap-1">
            <Link
              to={`/products/${product.id}/edit`}
              className="p-1.5 rounded-lg text-gray-400 hover:text-primary-600 hover:bg-primary-50 transition-colors"
            >
              <PencilIcon className="h-4 w-4" />
            </Link>
            <button
              onClick={() => onDelete(product)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
            >
              <TrashIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
