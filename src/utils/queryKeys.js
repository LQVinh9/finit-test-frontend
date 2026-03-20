export const productKeys = {
  all: ['products'],
  paged: (params) => ['products', 'paged', params],
  search: (filters) => ['products', 'search', filters],
  detail: (id) => ['products', id],
};

export const categoryKeys = {
  all: ['categories'],
  paged: (params) => ['categories', 'paged', params],
  detail: (id) => ['categories', id],
  products: (id, params) => ['categories', id, 'products', params],
};
