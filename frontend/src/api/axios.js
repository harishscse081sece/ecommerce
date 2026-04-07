import axios from 'axios';

// Base URL points to our Express backend
const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// Attach JWT token to every request if available
API.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user?.token) config.headers.Authorization = `Bearer ${user.token}`;
  return config;
});

export default API;
