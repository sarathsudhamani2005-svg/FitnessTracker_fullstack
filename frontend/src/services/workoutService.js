import api from './api'

export const getWorkouts = (userId) => api.get(`/workouts/user/${userId}`).then(({ data }) => data)
export const createWorkout = (workout) => api.post('/workouts', workout).then(({ data }) => data)
export const updateWorkout = (id, workout) => api.put(`/workouts/${id}`, workout).then(({ data }) => data)
export const deleteWorkout = (id) => api.delete(`/workouts/${id}`)
