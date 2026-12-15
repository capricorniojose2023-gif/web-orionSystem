import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // Esto lee automáticamente tu archivo .env
  headers: {
    'Content-Type': 'application/json'
  }
});

export default api;