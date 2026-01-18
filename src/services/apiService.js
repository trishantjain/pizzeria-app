import axios from 'axios';

// Base URL for API - change this if your server runs on a different port
const API_URL = 'http://localhost:5000/api';

// Simple axios instance with basic configuration
const api = axios.create({
    baseURL: API_URL,
    headers: { 'Content-Type': 'application/json' },
    timeout: 10000,
    withCredentials: true
});

// Pizza API calls
export const pizzaAPI = {
    getAll: () => api.get('/pizzas').then(res => res.data),
    seed: () => api.get('/pizzas/seed').then(res => res.data)
};

// Ingredient API calls
export const ingredientAPI = {
    getAll: () => api.get('/ingredients').then(res => res.data),
    seed: () => api.get('/ingredients/seed').then(res => res.data)
};

// Cart API calls
export const cartAPI = {
    getAll: (user_id) => api.get(`/cart/${user_id}`).then(res => res.data),
    add: (item) => api.post('/cart', item).then(res => res.data),
    update: (id, data) => api.put(`/cart/${id}`, data).then(res => res.data),
    delete: (id) => api.delete(`/cart/${id}`).then(res => res.data)
};

export default api;
