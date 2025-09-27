import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5001/api',  // Update this to match your backend port
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add interceptor to handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const fetchRevenue = async (range = 'monthly') => {
  const response = await api.get(`/revenue?range=${range}`);
  return response.data;
};

export const fetchTopProducts = async () => {
  const response = await api.get('/top-products');
  return response.data;
};

export const fetchActiveUsers = async () => {
  const response = await api.get('/active-users');
  return response.data;
};

export const fetchCartAbandonment = async () => {
  const response = await api.get('/cart-abandonment');
  return response.data;
};

export default api;
