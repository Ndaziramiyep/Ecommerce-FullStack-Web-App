const API_BASE_URL = 'http://localhost:3000/api';

// Auth token management
export const getAuthToken = () => localStorage.getItem('authToken');
export const setAuthToken = (token: string) => localStorage.setItem('authToken', token);
export const removeAuthToken = () => localStorage.removeItem('authToken');

// API request helper
const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const token = getAuthToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Network error' }));
    throw new Error(error.message || 'Request failed');
  }

  return response.json();
};

// Auth API
export const authAPI = {
  register: (email: string, password: string) =>
    apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  login: (email: string, password: string) =>
    apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  forgotPassword: (email: string) =>
    apiRequest('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),
};

// User API
export const userAPI = {
  getProfile: () => apiRequest('/users/profile'),
  logout: () => apiRequest('/users/logout', { method: 'POST' }),
};

// Products API
export const productsAPI = {
  getAll: () => apiRequest('/products'),
  getById: (id: string) => apiRequest(`/products/${id}`),
};

// Categories API
export const categoriesAPI = {
  getAll: () => apiRequest('/categories'),
};

// Cart API
export const cartAPI = {
  get: () => apiRequest('/cart'),
  addItem: (product: string, quantity: number) =>
    apiRequest('/cart/items', {
      method: 'POST',
      body: JSON.stringify({ product, quantity }),
    }),
  updateItem: (id: string, quantity: number) =>
    apiRequest(`/cart/items/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    }),
  removeItem: (id: string) =>
    apiRequest(`/cart/items/${id}`, { method: 'DELETE' }),
  clear: () => apiRequest('/cart', { method: 'DELETE' }),
};

// Orders API
export const ordersAPI = {
  create: (shippingAddress: string) =>
    apiRequest('/orders', {
      method: 'POST',
      body: JSON.stringify({ shippingAddress }),
    }),
  getAll: () => apiRequest('/orders'),
  getById: (id: string) => apiRequest(`/orders/${id}`),
};