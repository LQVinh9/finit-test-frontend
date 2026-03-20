import { Link } from 'react-router-dom';
import { PencilIcon, TrashIcon, EyeIcon, PhotoIcon } from '@heroicons/react/24/outline';
import StatusBadge from '../shared/StatusBadge';
import DataTable from '../shared/DataTable';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { LOW_STOCK_THRESHOLD } from '../../constants';

export default function ProductTable({ products, isLoading, onDelete }) {
  const columns = [
    {
      key: 'image',
      header: '',
      width: '60px',
      render: (row) =>
        row.imageUrl ? (
          <img
            src={row.imageUrl}
            alt={row.name}
            className="h-10 w-10 rounded-lg object-cover"
            onError={(e) => (e.target.style.display = 'none')}
          />
        ) : (
          <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center">
            <PhotoIcon className="h-5 w-5 text-gray-300" />
          </div>
        ),
    },
    {
      key: 'name',
      header: 'Product',
      render: (row) => (
        <div>
          <Link
            to={`/products/${row.id}`}
            className="font-medium text-gray-900 hover:text-primary-600"
          >
            {row.name}
          </Link>
          {row.sku && <p className="text-xs text-gray-400 font-mono mt-0.5">{row.sku}</p>}
        </div>
      ),
    },
    {
      key: 'categoryName',
      header: 'Category',
      render: (row) =>
        row.categoryName ? (
          <span className="px-2 py-0.5 rounded-md bg-primary-50 text-primary-700 text-xs font-medium">
            {row.categoryName}
          </span>
        ) : (
          <span className="text-gray-400">—</span>
        ),
    },
    {
      key: 'price',
      header: 'Price',
      render: (row) =>
        row.discountPrice ? (
          <div>
            <span className="font-semibold text-emerald-600">{formatCurrency(row.discountPrice)}</span>
            <span className="text-xs text-gray-400 line-through ml-1">{formatCurrency(row.price)}</span>
          </div>
        ) : (
          <span className="font-medium">{formatCurrency(row.price)}</span>
        ),
    },
    {
      key: 'stock',
      header: 'Stock',
      render: (row) => (
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
            row.stock < LOW_STOCK_THRESHOLD
              ? 'bg-amber-100 text-amber-800'
              : 'bg-gray-100 text-gray-700'
          }`}
        >
          {row.stock}
          {row.stock < LOW_STOCK_THRESHOLD && ' ⚠️'}
        </span>
      ),
    },
    {
      key: 'isActive',
      header: 'Status',
      render: (row) => <StatusBadge isActive={row.isActive} />,
    },
    {
      key: 'createdAt',
      header: 'Created',
      render: (row) => <span className="text-gray-500">{formatDate(row.createdAt)}</span>,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (row) => (
        <div className="flex items-center gap-1">
          <Link
            to={`/products/${row.id}`}
            className="p-1.5 rounded-lg text-gray-400 hover:text-primary-600 hover:bg-primary-50 transition-colors"
            title="View"
          >
            <EyeIcon className="h-4 w-4" />
          </Link>
          <Link
            to={`/products/${row.id}/edit`}
            className="p-1.5 rounded-lg text-gray-400 hover:text-primary-600 hover:bg-primary-50 transition-colors"
            title="Edit"
          >
            <PencilIcon className="h-4 w-4" />
          </Link>
          <button
            onClick={() => onDelete(row)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
            title="Delete"
          >
            <TrashIcon className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={products}
      isLoading={isLoading}
      emptyMessage="No products found"
    />
  );
}
