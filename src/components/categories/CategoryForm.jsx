import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link } from 'react-router-dom';
import { useAllCategories } from '../../hooks/useCategories';
import LoadingSpinner from '../shared/LoadingSpinner';

const schema = yup.object({
  name: yup.string().required('Name is required').max(100, 'Max 100 characters'),
  description: yup.string().max(500, 'Max 500 characters').nullable(),
  parentCategoryId: yup.number().nullable().transform((v, o) => (o === '' ? null : v)),
  sortOrder: yup.number().typeError('Must be a number').integer().min(0).default(0),
  isActive: yup.boolean().default(true),
});

export default function CategoryForm({ onSubmit, defaultValues, isEdit = false, isLoading }) {
  const { data: categories } = useAllCategories();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: '',
      description: '',
      parentCategoryId: '',
      sortOrder: 0,
      isActive: true,
      ...defaultValues,
    },
  });

  useEffect(() => {
    if (defaultValues) {
      reset({
        name: defaultValues.name || '',
        description: defaultValues.description || '',
        parentCategoryId: defaultValues.parentCategoryId ?? '',
        sortOrder: defaultValues.sortOrder ?? 0,
        isActive: defaultValues.isActive ?? true,
      });
    }
  }, [defaultValues, reset]);

  const handleFormSubmit = (data) => {
    const payload = {
      ...(isEdit && defaultValues?.id ? { id: defaultValues.id } : {}),
      name: data.name,
      description: data.description || null,
      parentCategoryId: data.parentCategoryId || null,
      sortOrder: data.sortOrder ?? 0,
      isActive: data.isActive,
    };
    onSubmit(payload);
  };

  const availableParents = categories?.filter((c) => !isEdit || c.id !== defaultValues?.id);

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5 max-w-lg">
      <div>
        <label className="form-label">Category Name *</label>
        <input {...register('name')} className="form-input" placeholder="Enter category name" />
        {errors.name && <p className="form-error">{errors.name.message}</p>}
      </div>

      <div>
        <label className="form-label">Description</label>
        <textarea
          {...register('description')}
          rows={3}
          className="form-input"
          placeholder="Category description..."
        />
        {errors.description && <p className="form-error">{errors.description.message}</p>}
      </div>

      <div>
        <label className="form-label">Parent Category</label>
        <select {...register('parentCategoryId')} className="form-input">
          <option value="">None (top-level)</option>
          {availableParents?.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        {errors.parentCategoryId && <p className="form-error">{errors.parentCategoryId.message}</p>}
      </div>

      <div>
        <label className="form-label">Sort Order</label>
        <input
          {...register('sortOrder')}
          type="number"
          min="0"
          className="form-input"
          placeholder="0"
        />
        {errors.sortOrder && <p className="form-error">{errors.sortOrder.message}</p>}
      </div>

      <div className="flex items-center gap-3">
        <Controller
          name="isActive"
          control={control}
          render={({ field }) => (
            <button
              type="button"
              onClick={() => field.onChange(!field.value)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                field.value ? 'bg-primary-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  field.value ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          )}
        />
        <label className="form-label mb-0">Active</label>
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
        <button type="submit" disabled={isLoading} className="btn-primary">
          {isLoading && <LoadingSpinner size="sm" />}
          {isEdit ? 'Update Category' : 'Create Category'}
        </button>
        <Link to="/categories" className="btn-secondary">
          Cancel
        </Link>
      </div>
    </form>
  );
}
