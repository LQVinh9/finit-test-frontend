import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { usePagedCategories, useAllCategories, useDeleteCategory } from '../../hooks/useCategories';
import Topbar from '../../components/layout/Topbar';
import DataTable from '../../components/shared/DataTable';
import Pagination from '../../components/shared/Pagination';
import StatusBadge from '../../components/shared/StatusBadge';
import ConfirmDialog from '../../components/shared/ConfirmDialog';
import CategoryTree from '../../components/categories/CategoryTree';
import ErrorMessage from '../../components/shared/ErrorMessage';
import { formatDate } from '../../utils/formatters';
import { DEFAULT_PAGE_SIZE } from '../../constants';

export default function CategoryListPage() {
  const [page, setPage] = useState(1);
  const [pageSize] = useState(DEFAULT_PAGE_SIZE);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);

  const { data, isLoading, error, refetch } = usePagedCategories({ pageNumber: page, pageSize });
  const { data: allCategories } = useAllCategories();
  const deleteMutation = useDeleteCategory();

  const confirmDelete = () => {
    if (!deleteTarget) return;
    deleteMutation.mutate(deleteTarget.id, {
      onSuccess: () => setDeleteTarget(null),
    });
  };

  const columns = [
    {
      key: 'name',
      header: 'Name',
      render: (row) => <span className="font-medium text-gray-900">{row.name}</span>,
    },
    {
      key: 'description',
      header: 'Description',
      render: (row) => <span className="text-gray-500 text-xs">{row.description || '—'}</span>,
    },
    {
      key: 'parentCategoryId',
      header: 'Parent',
      render: (row) => {
        const parent = allCategories?.find((c) => c.id === row.parentCategoryId);
        return parent ? (
          <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 text-xs">{parent.name}</span>
        ) : (
          <span className="text-gray-400 text-xs">—</span>
        );
      },
    },
    {
      key: 'sortOrder',
      header: 'Order',
      render: (row) => <span className="text-gray-500">{row.sortOrder}</span>,
    },
    {
      key: 'isActive',
      header: 'Status',
      render: (row) => <StatusBadge isActive={row.isActive} />,
    },
    {
      key: 'createdAt',
      header: 'Created',
      render: (row) => <span className="text-gray-400 text-xs">{formatDate(row.createdAt)}</span>,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (row) => (
        <div className="flex items-center gap-1">
          <Link
            to={`/categories/${row.id}/edit`}
            className="p-1.5 rounded-lg text-gray-400 hover:text-primary-600 hover:bg-primary-50 transition-colors"
          >
            <PencilIcon className="h-4 w-4" />
          </Link>
          <button
            onClick={() => setDeleteTarget(row)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
          >
            <TrashIcon className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <Topbar
        title="Categories"
        actions={
          <Link to="/categories/create" className="btn-primary">
            <PlusIcon className="h-4 w-4" /> Add Category
          </Link>
        }
      />

      <div className="p-6">
        {error ? (
          <ErrorMessage message={error.message} onRetry={refetch} />
        ) : (
          <div className="flex gap-6">
            {/* Sidebar: category tree */}
            {allCategories?.length > 0 && (
              <div className="w-56 flex-shrink-0">
                <div className="card p-3">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-1 mb-1">
                    Hierarchy
                  </p>
                  <CategoryTree
                    categories={allCategories}
                    selectedId={selectedCategoryId}
                    onSelect={setSelectedCategoryId}
                  />
                </div>
              </div>
            )}

            {/* Main table */}
            <div className="flex-1 min-w-0">
              <div className="card overflow-hidden">
                <DataTable
                  columns={columns}
                  data={data?.items}
                  isLoading={isLoading}
                  emptyMessage="No categories found"
                  emptyAction={
                    <Link to="/categories/create" className="btn-primary">
                      <PlusIcon className="h-4 w-4" /> Add Category
                    </Link>
                  }
                />
              </div>
              <Pagination
                currentPage={page}
                totalPages={data?.totalPages ?? 1}
                hasPrevious={data?.hasPrevious}
                hasNext={data?.hasNext}
                onPageChange={setPage}
              />
            </div>
          </div>
        )}
      </div>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Category"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
        isLoading={deleteMutation.isLoading}
      />
    </div>
  );
}
