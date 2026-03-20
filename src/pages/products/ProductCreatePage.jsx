import { useNavigate } from 'react-router-dom';
import { useCreateProduct } from '../../hooks/useProducts';
import Topbar from '../../components/layout/Topbar';
import ProductForm from '../../components/products/ProductForm';

export default function ProductCreatePage() {
  const navigate = useNavigate();
  const createMutation = useCreateProduct();

  const handleSubmit = (formData) => {
    createMutation.mutate(formData, {
      onSuccess: () => navigate('/products'),
    });
  };

  return (
    <div>
      <Topbar title="Add New Product" />
      <div className="p-6">
        <div className="card p-6 max-w-4xl">
          <ProductForm
            onSubmit={handleSubmit}
            isLoading={createMutation.isLoading}
          />
        </div>
      </div>
    </div>
  );
}
