import { useNavigate } from 'react-router-dom';
import { useCreateCategory } from '../../hooks/useCategories';
import Topbar from '../../components/layout/Topbar';
import CategoryForm from '../../components/categories/CategoryForm';

export default function CategoryCreatePage() {
  const navigate = useNavigate();
  const createMutation = useCreateCategory();

  const handleSubmit = (data) => {
    createMutation.mutate(data, {
      onSuccess: () => navigate('/categories'),
    });
  };

  return (
    <div>
      <Topbar title="Add New Category" />
      <div className="p-6">
        <div className="card p-6">
          <CategoryForm onSubmit={handleSubmit} isLoading={createMutation.isLoading} />
        </div>
      </div>
    </div>
  );
}
