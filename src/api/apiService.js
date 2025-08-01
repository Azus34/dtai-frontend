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
    if (error.response) {
      console.error(`Error en API: ${error.response.status} - ${error.response.statusText}`);
      console.error('URL:', error.config.url);
      console.error('Método:', error.config.method);
      console.error('Datos:', error.config.data);
      
      if (error.response.status === 401) {
        console.warn('Sesión inválida o expirada');
      }
    } else if (error.request) {
      console.error('No se recibió respuesta del servidor:', error.request);
    } else {
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

export default api;
