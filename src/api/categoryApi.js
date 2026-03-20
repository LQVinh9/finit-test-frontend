import api from './axiosInstance';

export const getAllCategories = () => api.get('/categories');

export const getPagedCategories = (params) =>
  api.get('/categories/paged', { params });

export const getCategoryById = (id) => api.get(`/categories/${id}`);

export const getProductsByCategory = (id, params) =>
  api.get(`/categories/${id}/products`, { params });

export const createCategory = (data) => api.post('/categories/create', data);

export const updateCategory = (data) => api.put('/categories/update', data);

export const deleteCategory = (id) => api.delete(`/categories/delete/${id}`);
