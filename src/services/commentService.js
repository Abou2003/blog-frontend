import api from '../api/axios' 

export const getComments = (articleId) =>
  api.get(`/api/articles/${articleId}/comments`).then(r => r.data)

export const addComment = (articleId, content) =>
  api.post(`/api/articles/${articleId}/comments`, { content }).then(r => r.data)

export const deleteComment = (commentId) =>
  api.delete(`/api/comments/${commentId}`)