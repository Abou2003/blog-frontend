import api from '../api/axios'
export const searchUsers = (username) =>
  api.get('/api/users/search', { params: { username } }).then(r => r.data)
export const addFriend = (friendId) => api.post(`/api/friends/${friendId}`).then(r => r.data)
export const getFriends = () => api.get('/api/friends').then(r => r.data)
export const removeFriend = (friendId) => api.delete(`/api/friends/${friendId}`)