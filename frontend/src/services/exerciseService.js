import api from './api'

export const getExercises = () => api.get('/exercises').then(({ data }) => data)
export const searchExercises = (name) => api.get('/exercises/search', { params: { name } }).then(({ data }) => data)
export const getExercisesByMuscle = (muscleGroup) => api.get(`/exercises/muscle/${encodeURIComponent(muscleGroup)}`).then(({ data }) => data)
export const createExercise = (exercise) => api.post('/exercises', exercise).then(({ data }) => data)
export const updateExercise = (id, exercise) => api.put(`/exercises/${id}`, exercise).then(({ data }) => data)
export const deleteExercise = (id) => api.delete(`/exercises/${id}`)
