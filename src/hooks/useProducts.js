import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productKeys } from '../utils/queryKeys';
import * as productApi from '../api/productApi';
import toast from 'react-hot-toast';

export const useAllProducts = () =>
  useQuery({
    queryKey: productKeys.all,
    queryFn: productApi.getAllProducts,
    staleTime: 1000 * 60 * 2,
  });

export const usePagedProducts = (params) =>
  useQuery({
    queryKey: productKeys.paged(params),
    queryFn: () => productApi.getPagedProducts(params),
    keepPreviousData: true,
    staleTime: 1000 * 60 * 2,
  });

export const useProductSearch = (filters, enabled = true) =>
  useQuery({
    queryKey: productKeys.search(filters),
    queryFn: () => productApi.searchProducts(filters),
    enabled,
    keepPreviousData: true,
    staleTime: 1000 * 60 * 1,
  });

export const useProductDetail = (id) =>
  useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => productApi.getProductById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 2,
  });

export const useCreateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: productApi.createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.all });
      toast.success('Product created successfully');
    },
    onError: (err) => toast.error(err.message || 'Failed to create product'),
  });
};

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: productApi.updateProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.all });
      toast.success('Product updated successfully');
    },
    onError: (err) => toast.error(err.message || 'Failed to update product'),
  });
};

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: productApi.deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.all });
      toast.success('Product deleted successfully');
    },
    onError: (err) => toast.error(err.message || 'Failed to delete product'),
  });
};

export const useImportProducts = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: productApi.importProducts,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.all });
    },
    onError: (err) => toast.error(err.message || 'Import failed'),
  });
};
