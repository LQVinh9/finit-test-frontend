import { useParams, useNavigate } from 'react-router-dom';
import { useProductDetail, useUpdateProduct } from '../../hooks/useProducts';
import Topbar from '../../components/layout/Topbar';
import ProductForm from '../../components/products/ProductForm';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import ErrorMessage from '../../components/shared/ErrorMessage';

export default function ProductEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: product, isLoading, error, refetch } = useProductDetail(id);
  const updateMutation = useUpdateProduct();

  const handleSubmit = (formData) => {
    updateMutation.mutate(formData, {
      onSuccess: () => navigate(`/products/${id}`),
    });
  };

  if (isLoading) return (
    <div>
      <Topbar title="Edit Product" />
      <LoadingSpinner fullPage />
    </div>
  );

  if (error) return (
    <div>
      <Topbar title="Edit Product" />
      <ErrorMessage message={error.message} onRetry={refetch} />
    </div>
  );

  return (
    <div>
      <Topbar title={`Edit: ${product?.name}`} />
      <div className="p-6">
        <div className="card p-6 max-w-4xl">
          <ProductForm
            onSubmit={handleSubmit}
            defaultValues={product}
            isEdit
            isLoading={updateMutation.isLoading}
          />
        </div>
      </div>
    </div>
  );
}
