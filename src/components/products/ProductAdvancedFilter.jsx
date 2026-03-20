import { useState } from 'react';
import { FunnelIcon, ChevronDownIcon, ChevronUpIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { useAllCategories } from '../../hooks/useCategories';

const defaultFilters = {
  categoryId: '',
  searchTerm: '',
  createFrom: '',
  createTo: '',
  isActive: '',
  priceFrom: '',
  priceTo: '',
  stockFrom: '',
  stockTo: '',
};

export default function ProductAdvancedFilter({ onSearch, onReset }) {
  const [open, setOpen] = useState(false);
  const [filters, setFilters] = useState(defaultFilters);
  const { data: categories } = useAllCategories();

  const handleChange = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

  const handleSearch = () => {
    const active = Object.fromEntries(
      Object.entries(filters).filter(([, v]) => v !== '' && v !== null && v !== undefined)
    );
    onSearch(active);
  };

  const handleReset = () => {
    setFilters(defaultFilters);
    onReset();
  };

  const activeCount = Object.values(filters).filter((v) => v !== '').length;

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
      >
        <span className="flex items-center gap-2">
          <FunnelIcon className="h-4 w-4 text-gray-500" />
          Advanced Filters
          {activeCount > 0 && (
            <span className="inline-flex items-center justify-center h-5 min-w-[20px] px-1 rounded-full bg-primary-600 text-white text-xs">
              {activeCount}
            </span>
          )}
        </span>
        {open ? <ChevronUpIcon className="h-4 w-4" /> : <ChevronDownIcon className="h-4 w-4" />}
      </button>

      {open && (
        <div className="px-4 pb-4 border-t border-gray-100">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            <div>
              <label className="form-label">Search Term</label>
              <input
                value={filters.searchTerm}
                onChange={(e) => handleChange('searchTerm', e.target.value)}
                className="form-input"
                placeholder="Name, SKU..."
              />
            </div>

            <div>
              <label className="form-label">Category</label>
              <select
                value={filters.categoryId}
                onChange={(e) => handleChange('categoryId', e.target.value)}
                className="form-input"
              >
                <option value="">All categories</option>
                {categories?.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="form-label">Status</label>
              <select
                value={filters.isActive}
                onChange={(e) => handleChange('isActive', e.target.value)}
                className="form-input"
              >
                <option value="">All</option>
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>
            </div>

            <div>
              <label className="form-label">Price From</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={filters.priceFrom}
                onChange={(e) => handleChange('priceFrom', e.target.value)}
                className="form-input"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="form-label">Price To</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={filters.priceTo}
                onChange={(e) => handleChange('priceTo', e.target.value)}
                className="form-input"
                placeholder="9999.99"
              />
            </div>

            <div>
              <label className="form-label">Stock From</label>
              <input
                type="number"
                min="0"
                value={filters.stockFrom}
                onChange={(e) => handleChange('stockFrom', e.target.value)}
                className="form-input"
                placeholder="0"
              />
            </div>
            <div>
              <label className="form-label">Stock To</label>
              <input
                type="number"
                min="0"
                value={filters.stockTo}
                onChange={(e) => handleChange('stockTo', e.target.value)}
                className="form-input"
                placeholder="1000"
              />
            </div>

            <div>
              <label className="form-label">Created From</label>
              <input
                type="date"
                value={filters.createFrom}
                onChange={(e) => handleChange('createFrom', e.target.value)}
                className="form-input"
              />
            </div>
            <div>
              <label className="form-label">Created To</label>
              <input
                type="date"
                value={filters.createTo}
                onChange={(e) => handleChange('createTo', e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100">
            <button type="button" onClick={handleSearch} className="btn-primary">
              Search
            </button>
            <button type="button" onClick={handleReset} className="btn-secondary">
              <XMarkIcon className="h-4 w-4" />
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
