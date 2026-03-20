import { useParams, useNavigate } from 'react-router-dom';
import { useCategoryDetail, useUpdateCategory } from '../../hooks/useCategories';
import Topbar from '../../components/layout/Topbar';
import CategoryForm from '../../components/categories/CategoryForm';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import ErrorMessage from '../../components/shared/ErrorMessage';

export default function CategoryEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: category, isLoading, error, refetch } = useCategoryDetail(id);
  const updateMutation = useUpdateCategory();

  const handleSubmit = (data) => {
    updateMutation.mutate(data, {
      onSuccess: () => navigate('/categories'),
    });
  };

  if (isLoading) return (
    <div>
      <Topbar title="Edit Category" />
      <LoadingSpinner fullPage />
    </div>
  );

  if (error) return (
    <div>
      <Topbar title="Edit Category" />
      <ErrorMessage message={error.message} onRetry={refetch} />
    </div>
  );

  return (
    <div>
      <Topbar title={`Edit: ${category?.name}`} />
      <div className="p-6">
        <div className="card p-6">
          <CategoryForm
            onSubmit={handleSubmit}
            defaultValues={category}
            isEdit
            isLoading={updateMutation.isLoading}
          />
        </div>
      </div>
    </div>
  );
}
