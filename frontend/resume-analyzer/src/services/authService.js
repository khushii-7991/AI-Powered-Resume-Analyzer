import api from './api';

export async function registerRequest(userData) {
    const response = await api.post('/auth/register', userData);

    return response.data;
}

export async function loginRequest(credentials) {
    const response = await api.post('/auth/login', credentials);

    return response.data;
}

export async function getCurrentUser() {
    const response = await api.get('/auth/me');

    return response.data;
}

export async function logoutRequest() {
    const response = await api.post('/auth/logout');

    return response.data;
}