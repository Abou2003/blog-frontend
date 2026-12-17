import axios from 'axios';

export const API_URL = 'http://localhost:8080';

const api = axios.create({ baseURL : API_URL});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
})
export const getErrorMessage = (error) => {
    return (
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        'Une erreur est survenue'
  )
}

export default api;
