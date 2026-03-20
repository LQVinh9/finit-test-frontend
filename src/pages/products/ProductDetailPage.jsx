import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PencilIcon, TrashIcon, ArrowLeftIcon, PhotoIcon } from '@heroicons/react/24/outline';
import { useProductDetail, useDeleteProduct } from '../../hooks/useProducts';
import Topbar from '../../components/layout/Topbar';
import StatusBadge from '../../components/shared/StatusBadge';
import ConfirmDialog from '../../components/shared/ConfirmDialog';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import ErrorMessage from '../../components/shared/ErrorMessage';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import { LOW_STOCK_THRESHOLD } from '../../constants';

function DetailRow({ label, value }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start py-3 border-b border-gray-50 last:border-0">
      <dt className="text-sm text-gray-500 font-medium w-40 flex-shrink-0">{label}</dt>
      <dd className="text-sm text-gray-900 mt-1 sm:mt-0">{value ?? '—'}</dd>
    </div>
  );
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showDelete, setShowDelete] = useState(false);

  const { data: product, isLoading, error, refetch } = useProductDetail(id);
  const deleteMutation = useDeleteProduct();

  const handleDelete = () => {
    deleteMutation.mutate(id, {
      onSuccess: () => navigate('/products'),
    });
  };

  if (isLoading) return (
    <div>
      <Topbar />
      <LoadingSpinner fullPage />
    </div>
  );

  if (error) return (
    <div>
      <Topbar />
      <ErrorMessage message={error.message} onRetry={refetch} />
    </div>
  );

  const isLowStock = product?.stock < LOW_STOCK_THRESHOLD;

  let customAttrs = null;
  try {
    if (product?.customAttributes) {
      customAttrs = JSON.parse(product.customAttributes);
    }
  } catch {}

  return (
    <div>
      <Topbar title={product?.name} />
      <div className="p-6">
        <div className="max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Image */}
            <div className="card p-4">
              <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center">
                {product?.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                ) : (
                  <PhotoIcon className="h-16 w-16 text-gray-300" />
                )}
              </div>
              <div className="mt-3 flex items-center gap-2">
                <StatusBadge isActive={product?.isActive} />
                {isLowStock && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                    Low Stock
                  </span>
                )}
              </div>
            </div>

            {/* Details */}
            <div className="lg:col-span-2 space-y-4">
              <div className="card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-gray-900">Product Details</h2>
                  <div className="flex gap-2">
                    <Link to={`/products/${id}/edit`} className="btn-secondary">
                      <PencilIcon className="h-4 w-4" /> Edit
                    </Link>
                    <button onClick={() => setShowDelete(true)} className="btn-danger">
                      <TrashIcon className="h-4 w-4" /> Delete
                    </button>
                  </div>
                </div>

                <dl>
                  <DetailRow label="Name" value={product?.name} />
                  <DetailRow label="SKU" value={product?.sku} />
                  <DetailRow label="Category" value={product?.categoryName} />
                  <DetailRow
                    label="Price"
                    value={
                      product?.discountPrice ? (
                        <span className="flex items-center gap-2">
                          <span className="font-bold text-emerald-600">{formatCurrency(product.discountPrice)}</span>
                          <span className="text-gray-400 line-through text-xs">{formatCurrency(product.price)}</span>
                        </span>
                      ) : (
                        formatCurrency(product?.price)
                      )
                    }
                  />
                  <DetailRow
                    label="Stock"
                    value={
                      <span className={isLowStock ? 'text-amber-600 font-medium' : ''}>
                        {product?.stock}
                        {isLowStock && ' (Low Stock)'}
                      </span>
                    }
                  />
                  <DetailRow label="Description" value={product?.description} />
                  <DetailRow label="Created" value={formatDateTime(product?.createdAt)} />
                  <DetailRow label="Updated" value={formatDateTime(product?.updatedAt)} />
                </dl>
              </div>

              {customAttrs && Object.keys(customAttrs).length > 0 && (
                <div className="card p-5">
                  <h2 className="font-semibold text-gray-900 mb-3">Custom Attributes</h2>
                  <dl>
                    {Object.entries(customAttrs).map(([key, val]) => (
                      <DetailRow key={key} label={key} value={String(val)} />
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </div>

          <div className="mt-4">
            <Link to="/products" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary-600">
              <ArrowLeftIcon className="h-4 w-4" /> Back to Products
            </Link>
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={showDelete}
        title="Delete Product"
        message={`Are you sure you want to delete "${product?.name}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
        isLoading={deleteMutation.isLoading}
      />
    </div>
  );
}
