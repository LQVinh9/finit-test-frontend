import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  PlusIcon,
  ArrowUpTrayIcon,
  MagnifyingGlassIcon,
  Squares2X2Icon,
  ListBulletIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { usePagedProducts, useProductSearch, useDeleteProduct } from '../../hooks/useProducts';
import { useAllCategories } from '../../hooks/useCategories';
import Topbar from '../../components/layout/Topbar';
import Pagination from '../../components/shared/Pagination';
import ConfirmDialog from '../../components/shared/ConfirmDialog';
import ProductTable from '../../components/products/ProductTable';
import ProductCard from '../../components/products/ProductCard';
import ProductAdvancedFilter from '../../components/products/ProductAdvancedFilter';
import { useDebounce } from '../../utils/useDebounce';
import { DEFAULT_PAGE_SIZE, PAGE_SIZE_OPTIONS } from '../../constants';
import EmptyState from '../../components/shared/EmptyState';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import ErrorMessage from '../../components/shared/ErrorMessage';

export default function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState('table');
  const [searchMode, setSearchMode] = useState('quick');
  const [quickSearch, setQuickSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [advancedFilters, setAdvancedFilters] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const pageNumber = parseInt(searchParams.get('page') || '1');
  const pageSize = parseInt(searchParams.get('size') || DEFAULT_PAGE_SIZE);

  const debouncedSearch = useDebounce(quickSearch, 300);
  const { data: categories } = useAllCategories();

  const quickParams = {
    pageNumber,
    pageSize,
    ...(debouncedSearch ? { searchTerm: debouncedSearch } : {}),
    ...(categoryFilter ? { categoryId: categoryFilter } : {}),
  };

  const { data: quickData, isLoading: quickLoading, error: quickError, refetch: quickRefetch } =
    usePagedProducts(quickParams);

  const { data: searchData, isLoading: searchLoading, error: searchError, refetch: searchRefetch } =
    useProductSearch(
      advancedFilters ? { ...advancedFilters, pageNumber, pageSize } : {},
      searchMode === 'advanced' && !!advancedFilters
    );

  const deleteMutation = useDeleteProduct();

  const isAdvanced = searchMode === 'advanced' && !!advancedFilters;
  const data = isAdvanced ? searchData : quickData;
  const isLoading = isAdvanced ? searchLoading : quickLoading;
  const error = isAdvanced ? searchError : quickError;
  const refetch = isAdvanced ? searchRefetch : quickRefetch;

  const products = data?.items ?? [];
  const totalPages = data?.totalPages ?? 1;
  const totalCount = data?.totalCount ?? 0;

  const setPage = (page) => setSearchParams((prev) => { prev.set('page', page); return prev; });
  const setSize = (size) => setSearchParams((prev) => { prev.set('size', size); prev.set('page', 1); return prev; });

  const handleAdvancedSearch = (filters) => {
    setAdvancedFilters(filters);
    setSearchMode('advanced');
    setPage(1);
  };

  const handleAdvancedReset = () => {
    setAdvancedFilters(null);
    setSearchMode('quick');
    setPage(1);
  };

  const handleDelete = (product) => setDeleteTarget(product);

  const confirmDelete = () => {
    if (!deleteTarget) return;
    deleteMutation.mutate(deleteTarget.id, {
      onSuccess: () => setDeleteTarget(null),
    });
  };

  return (
    <div>
      <Topbar
        title="Products"
        actions={
          <>
            <Link to="/products/import" className="btn-secondary">
              <ArrowUpTrayIcon className="h-4 w-4" /> Import
            </Link>
            <Link to="/products/create" className="btn-primary">
              <PlusIcon className="h-4 w-4" /> Add Product
            </Link>
          </>
        }
      />

      <div className="p-6 space-y-4">
        {/* Quick search row */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-md">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              value={quickSearch}
              onChange={(e) => {
                setQuickSearch(e.target.value);
                setSearchMode('quick');
                setAdvancedFilters(null);
                setPage(1);
              }}
              className="form-input pl-9 pr-8"
              placeholder="Search products..."
            />
            {quickSearch && (
              <button
                onClick={() => setQuickSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-4 w-4" />
              </button>
            )}
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => { setCategoryFilter(e.target.value); setPage(1); }}
            className="form-input w-full sm:w-48"
          >
            <option value="">All categories</option>
            {categories?.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        {/* Advanced filter */}
        <ProductAdvancedFilter onSearch={handleAdvancedSearch} onReset={handleAdvancedReset} />

        {/* Controls row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <p className="text-sm text-gray-500">
              {isLoading ? '...' : `${totalCount} product${totalCount !== 1 ? 's' : ''}`}
            </p>
            <select
              value={pageSize}
              onChange={(e) => setSize(Number(e.target.value))}
              className="form-input py-1 text-xs w-auto"
            >
              {PAGE_SIZE_OPTIONS.map((s) => (
                <option key={s} value={s}>{s} per page</option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-1 border border-gray-200 rounded-lg p-0.5">
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded transition-colors ${viewMode === 'table' ? 'bg-primary-600 text-white' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <ListBulletIcon className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded transition-colors ${viewMode === 'grid' ? 'bg-primary-600 text-white' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <Squares2X2Icon className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        {error ? (
          <ErrorMessage message={error.message} onRetry={refetch} />
        ) : (
          <div className={`card overflow-hidden ${isLoading ? 'opacity-60' : ''}`}>
            {viewMode === 'table' ? (
              <ProductTable products={products} isLoading={isLoading} onDelete={handleDelete} />
            ) : isLoading ? (
              <div className="flex items-center justify-center py-16"><LoadingSpinner /></div>
            ) : products.length === 0 ? (
              <EmptyState
                title="No products found"
                description="Try adjusting your search or filters"
                action={
                  <Link to="/products/create" className="btn-primary">
                    <PlusIcon className="h-4 w-4" /> Add Product
                  </Link>
                }
              />
            ) : (
              <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} onDelete={handleDelete} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Pagination */}
        {!error && (
          <Pagination
            currentPage={pageNumber}
            totalPages={totalPages}
            hasPrevious={data?.hasPrevious}
            hasNext={data?.hasNext}
            onPageChange={setPage}
          />
        )}
      </div>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Product"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
        isLoading={deleteMutation.isLoading}
      />
    </div>
  );
}
