import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link } from 'react-router-dom';
import { useAllCategories } from '../../hooks/useCategories';
import ProductImageUpload from './ProductImageUpload';
import LoadingSpinner from '../shared/LoadingSpinner';

const baseSchema = {
  name: yup.string().required('Name is required').max(200, 'Max 200 characters'),
  description: yup.string().max(1000, 'Max 1000 characters').nullable(),
  price: yup.number().typeError('Price must be a number').required('Price is required').min(0, 'Must be >= 0'),
  discountPrice: yup
    .number()
    .typeError('Must be a number')
    .nullable()
    .transform((v, o) => (o === '' ? null : v))
    .min(0, 'Must be >= 0')
    .test('less-than-price', 'Discount price must be less than price', function (value) {
      if (value == null) return true;
      return value < this.parent.price;
    }),
  stock: yup.number().typeError('Stock must be a number').required('Stock is required').integer('Must be an integer').min(0, 'Must be >= 0'),
  sku: yup.string().max(100, 'Max 100 characters').nullable(),
  categoryId: yup.number().typeError('Please select a category').required('Category is required').min(1, 'Please select a category'),
  isActive: yup.boolean(),
};

const createSchema = yup.object({ ...baseSchema });
const editSchema = yup.object({ ...baseSchema });

export default function ProductForm({ onSubmit, defaultValues, isEdit = false, isLoading }) {
  const { data: categories } = useAllCategories();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(isEdit ? editSchema : createSchema),
    defaultValues: {
      name: '',
      description: '',
      price: '',
      discountPrice: '',
      stock: '',
      sku: '',
      categoryId: '',
      isActive: true,
      image: null,
      ...defaultValues,
    },
  });

  useEffect(() => {
    if (defaultValues) {
      reset({
        name: defaultValues.name || '',
        description: defaultValues.description || '',
        price: defaultValues.price ?? '',
        discountPrice: defaultValues.discountPrice ?? '',
        stock: defaultValues.stock ?? '',
        sku: defaultValues.sku || '',
        categoryId: defaultValues.categoryId ?? '',
        isActive: defaultValues.isActive ?? true,
        image: null,
      });
    }
  }, [defaultValues, reset]);

  const handleFormSubmit = (data) => {
    const formData = new FormData();
    if (isEdit && defaultValues?.id) formData.append('id', defaultValues.id);
    formData.append('name', data.name);
    if (data.description) formData.append('description', data.description);
    formData.append('price', data.price);
    if (data.discountPrice != null && data.discountPrice !== '') formData.append('discountPrice', data.discountPrice);
    formData.append('stock', data.stock);
    if (data.sku) formData.append('sku', data.sku);
    formData.append('categoryId', data.categoryId);
    formData.append('isActive', data.isActive ? 'true' : 'false');
    if (data.image) formData.append('image', data.image);
    if (isEdit && defaultValues?.imageUrl && !data.image) formData.append('imageUrl', defaultValues.imageUrl);
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-5">
          <div>
            <label className="form-label">Product Name *</label>
            <input {...register('name')} className="form-input" placeholder="Enter product name" />
            {errors.name && <p className="form-error">{errors.name.message}</p>}
          </div>

          <div>
            <label className="form-label">Description</label>
            <textarea
              {...register('description')}
              rows={4}
              className="form-input"
              placeholder="Product description..."
            />
            {errors.description && <p className="form-error">{errors.description.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label">Price (USD) *</label>
              <input
                {...register('price')}
                type="number"
                step="0.01"
                min="0"
                className="form-input"
                placeholder="0.00"
              />
              {errors.price && <p className="form-error">{errors.price.message}</p>}
            </div>
            <div>
              <label className="form-label">Discount Price</label>
              <input
                {...register('discountPrice')}
                type="number"
                step="0.01"
                min="0"
                className="form-input"
                placeholder="0.00 (optional)"
              />
              {errors.discountPrice && <p className="form-error">{errors.discountPrice.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label">Stock *</label>
              <input
                {...register('stock')}
                type="number"
                min="0"
                className="form-input"
                placeholder="0"
              />
              {errors.stock && <p className="form-error">{errors.stock.message}</p>}
            </div>
            <div>
              <label className="form-label">SKU</label>
              <input {...register('sku')} className="form-input" placeholder="SKU-001 (optional)" />
              {errors.sku && <p className="form-error">{errors.sku.message}</p>}
            </div>
          </div>

          <div>
            <label className="form-label">Category *</label>
            <select {...register('categoryId')} className="form-input">
              <option value="">Select a category</option>
              {categories?.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
            {errors.categoryId && <p className="form-error">{errors.categoryId.message}</p>}
          </div>

          {isEdit && (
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
          )}
        </div>

        {/* Right column: image */}
        <div>
          <label className="form-label">Product Image {!isEdit && '*'}</label>
          <Controller
            name="image"
            control={control}
            render={({ field }) => (
              <ProductImageUpload
                value={field.value}
                onChange={field.onChange}
                currentImageUrl={isEdit ? defaultValues?.imageUrl : null}
                error={errors.image?.message}
              />
            )}
          />
        </div>
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
        <button type="submit" disabled={isLoading} className="btn-primary">
          {isLoading && <LoadingSpinner size="sm" />}
          {isEdit ? 'Update Product' : 'Create Product'}
        </button>
        <Link to="/products" className="btn-secondary">
          Cancel
        </Link>
      </div>
    </form>
  );
}
