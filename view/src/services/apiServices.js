import api from '../api/axios.js'

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
}
export const categoryService = {
  getAll: () => api.get('/categories'),
  getById: (id) => api.get(`/categories/${id}`),
  create: (data) => api.post('/categories', data),
  update: (id, data) => api.patch(`/categories/${id}`, data),
  remove: (id) => api.delete(`/categories/${id}`),
}
export const foodService = {
  getAll: () => api.get('/food'),
  getById: (id) => api.get(`/food/${id}`),
  create: (data) => api.post('/food', data),
  update: (id, data) => api.patch(`/food/${id}`, data),
  remove: (id) => api.delete(`/food/${id}`),
}
export const cartService = {
  get: () => api.get('/cart'),
  add: (foodID, quantity = 1) => api.post('/cart/items', { foodID, quantity }),
  update: (foodID, quantity) => api.patch(`/cart/items/${foodID}`, { quantity }),
  remove: (foodID) => api.delete(`/cart/items/${foodID}`),
  clear: () => api.delete('/cart'),
}
export const orderService = {
  create: (discountCode) => api.post('/orders', discountCode ? { discountCode } : {}),
  getMy: () => api.get('/orders'),
  getAll: () => api.get('/orders/all'),
  getById: (id) => api.get(`/orders/${id}`),
  cancel: (id) => api.patch(`/orders/${id}/cancel`),
  updateStatus: (id, status) => api.patch(`/orders/${id}/status`, { status }),
}
export const discountService = {
  getAll: () => api.get('/discounts'),
  getById: (id) => api.get(`/discounts/${id}`),
  create: (data) => api.post('/discounts', data),
  update: (id, data) => api.patch(`/discounts/${id}`, data),
  remove: (id) => api.delete(`/discounts/${id}`),
}
