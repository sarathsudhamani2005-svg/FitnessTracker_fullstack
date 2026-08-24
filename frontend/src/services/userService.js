import api from './api'

export const getUser = (id) => api.get(`/users/${id}`).then(({ data }) => data)
export const createUser = (user) => api.post('/users', user).then(({ data }) => data)
export const updateUser = (id, user) => api.put(`/users/${id}`, user).then(({ data }) => data)
export const deleteUser = (id) => api.delete(`/users/${id}`)
