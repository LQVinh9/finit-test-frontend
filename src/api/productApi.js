import api from './axiosInstance';

export const getAllProducts = () => api.get('/products');

export const getPagedProducts = (params) =>
  api.get('/products/paged', { params });

export const getProductById = (id) => api.get(`/products/${id}`);

export const searchProducts = (filters) =>
  api.get('/products/search', { params: filters });

export const createProduct = (formData) =>
  api.post('/products/create', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export const updateProduct = (formData) =>
  api.put('/products/update', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export const deleteProduct = (id) => api.delete(`/products/delete/${id}`);

export const importProducts = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/products/import', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
