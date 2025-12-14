import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (username, email, password) =>
    api.post('/api/auth/register', { username, email, password }),
  login: (email, password) =>
    api.post('/api/auth/login', { email, password }),
};

export const sweetsAPI = {
  getAll: () => api.get('/api/sweets'),
  search: (params) => api.get('/api/sweets/search', { params }),
  purchase: (id) => api.post(`/api/sweets/${id}/purchase`),
  create: (payload) => api.post('/api/sweets', payload),
  delete: (id) => api.delete(`/api/sweets/${id}`),
};
