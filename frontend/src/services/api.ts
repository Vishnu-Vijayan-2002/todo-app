import axios from 'axios';
// http://localhost:5000/api/todos
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api', // Adjust this base URL to match your backend
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;