import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { categoryKeys } from '../utils/queryKeys';
import * as categoryApi from '../api/categoryApi';
import toast from 'react-hot-toast';

export const useAllCategories = () =>
  useQuery({
    queryKey: categoryKeys.all,
    queryFn: categoryApi.getAllCategories,
    staleTime: 1000 * 60 * 5,
  });

export const usePagedCategories = (params) =>
  useQuery({
    queryKey: categoryKeys.paged(params),
    queryFn: () => categoryApi.getPagedCategories(params),
    keepPreviousData: true,
    staleTime: 1000 * 60 * 2,
  });

export const useCategoryDetail = (id) =>
  useQuery({
    queryKey: categoryKeys.detail(id),
    queryFn: () => categoryApi.getCategoryById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 2,
  });

export const useCategoryProducts = (id, params) =>
  useQuery({
    queryKey: categoryKeys.products(id, params),
    queryFn: () => categoryApi.getProductsByCategory(id, params),
    enabled: !!id,
    keepPreviousData: true,
    staleTime: 1000 * 60 * 2,
  });

export const useCreateCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: categoryApi.createCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: categoryKeys.all });
      toast.success('Category created successfully');
    },
    onError: (err) => toast.error(err.message || 'Failed to create category'),
  });
};

export const useUpdateCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: categoryApi.updateCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: categoryKeys.all });
      toast.success('Category updated successfully');
    },
    onError: (err) => toast.error(err.message || 'Failed to update category'),
  });
};

export const useDeleteCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: categoryApi.deleteCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: categoryKeys.all });
      toast.success('Category deleted successfully');
    },
    onError: (err) => toast.error(err.message || 'Failed to delete category'),
  });
};
