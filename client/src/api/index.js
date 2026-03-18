import api from './axios';

export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

export const adsApi = {
  getAll: (params, config = {}) => api.get('/ads', { params, ...config }),
  getById: (id) => api.get(`/ads/${id}`),
  getByUser: (userId) => api.get(`/ads/user/${userId}`),
  getSimilar: (id) => api.get(`/ads/${id}/similar`),
  create: (data) => api.post('/ads', data),
  update: (id, data) => api.put(`/ads/${id}`, data),
  remove: (id) => api.delete(`/ads/${id}`)
};

export const categoriesApi = {
  getAll: () => api.get('/categories'),
};

export const profileApi = {
  getById: (id) => api.get(`/profile/${id}`),
};

export const savedApi = {
  getAll: () => api.get('/saved'),
  save: (adId) => api.post('/saved', { adId }),
  unsave: (adId) => api.delete(`/saved/${adId}`),
};
