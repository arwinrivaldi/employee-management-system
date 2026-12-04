import axios from 'axios';

const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/api', // Replace with your API base URL
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
    },
    timeout:15000,
});

export default api;