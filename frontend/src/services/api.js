import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const authAPI = {
  register: (name, email, password) =>
    api.post('/auth/register', { name, email, password }),
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  getProfile: () => api.get('/auth/profile'),
};

// Songs
export const songsAPI = {
  getAll: (params) => api.get('/songs', { params }),
  getById: (id) => api.get(`/songs/${id}`),
  search: (q) => api.get('/songs/search', { params: { q } }),
  create: (data) => api.post('/songs', data),
  delete: (id) => api.delete(`/songs/${id}`),
};

// Playlists
export const playlistsAPI = {
  getAll: () => api.get('/playlists'),
  getById: (id) => api.get(`/playlists/${id}`),
  create: (data) => api.post('/playlists', data),
  update: (id, data) => api.put(`/playlists/${id}`, data),
  delete: (id) => api.delete(`/playlists/${id}`),
  addSong: (id, songId) =>
    api.post(`/playlists/${id}/songs`, { songId }),
  removeSong: (id, songId) =>
    api.delete(`/playlists/${id}/songs`, { data: { songId } }),
};

// History
export const historyAPI = {
  add: (songId, duration) =>
    api.post('/history', { songId, duration }),
  get: (params) => api.get('/history', { params }),
  getStats: () => api.get('/history/stats'),
};

// Rooms
export const roomsAPI = {
  getAll: () => api.get('/rooms'),
  getById: (id) => api.get(`/rooms/${id}`),
  create: (data) => api.post('/rooms', data),
  join: (id) => api.post(`/rooms/${id}/join`),
  addToQueue: (id, songId) =>
    api.post(`/rooms/${id}/queue`, { songId }),
  getMessages: (id) => api.get(`/rooms/${id}/messages`),
  delete: (id) => api.delete(`/rooms/${id}`),
};

export default api;
