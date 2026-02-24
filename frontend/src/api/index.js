import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1',
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

// ── Products ──────────────────────────────────────────────────────────────────
export const getProducts = (params = {}) =>
    api.get('/products', { params }).then((r) => r.data);

export const getProduct = (id) =>
    api.get(`/products/${id}`).then((r) => r.data);

// ── Orders ────────────────────────────────────────────────────────────────────
export const createOrder = (payload) =>
    api.post('/orders', payload).then((r) => r.data);

export const getOrder = (id) =>
    api.get(`/orders/${id}`).then((r) => r.data);

export default api;
