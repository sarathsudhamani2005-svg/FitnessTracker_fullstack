import api from './api'

export const getProgress = (userId) => api.get(`/progress/user/${userId}`).then(({ data }) => data)
export const createProgress = (progress) => api.post('/progress', progress).then(({ data }) => data)
export const updateProgress = (id, progress) => api.put(`/progress/${id}`, progress).then(({ data }) => data)
export const deleteProgress = (id) => api.delete(`/progress/${id}`)
