// frontend/src/api/apiService.js
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const api = axios.create({
  baseURL: 'http://localhost:5002/api',
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true
});


api.interceptors.response.use(
  response => response,
  error => {
    if (error.response && error.response.status === 401) {
      console.warn('Sesión inválida o expirada');
    }
    return Promise.reject(error);
  }
);

export default api;
