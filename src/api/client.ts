import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

export const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000,
});

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        // Handle global errors here if needed
        console.error('API Error:', error);
        return Promise.reject(error);
    }
);
