import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
    timeout: 15000,
    headers: {
        'X-CSRF-Protection': '1'
    }
});

export default api;