import api from '../api/axios' 

export const getMyArticles = () => api.get('/api/articles/mine').then(r => r.data)
export const createArticle = (data) => api.post('/api/articles', data).then(r => r.data)
export const updateArticle = (id, data) => api.put(`/api/articles/${id}`, data).then(r => r.data)
export const deleteArticle = (id) => api.delete(`/api/articles/${id}`)
export const getFeed = () => api.get('/api/articles/feed').then(r => r.data)
export const getArticle = (id) => api.get(`/api/articles/${id}`).then(r => r.data)