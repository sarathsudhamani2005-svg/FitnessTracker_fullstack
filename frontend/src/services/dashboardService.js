import api from './api'

export const getDashboard = (userId) => api.get(`/dashboard/${userId}`).then(({ data }) => data)
