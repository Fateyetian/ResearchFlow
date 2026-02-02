import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor for auth
api.interceptors.request.use((config) => {
  // Add auth token if available
  const token = localStorage.getItem('clerk-token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error)
    return Promise.reject(error)
  }
)

// API endpoints
export const feedsApi = {
  getFeeds: (params?: { skip?: number; limit?: number; source?: string; search?: string }) =>
    api.get('/api/feeds', { params }),
  getFeed: (id: string) => api.get(`/api/feeds/${id}`),
}

export const notesApi = {
  getNotes: (userId: string, params?: { skip?: number; limit?: number }) =>
    api.get('/api/notes', { params: { user_id: userId, ...params } }),
  createNote: (data: FormData) => api.post('/api/notes', data),
  searchNotes: (userId: string, query: string) =>
    api.get('/api/notes/search', { params: { user_id: userId, query } }),
}

export const configApi = {
  getConfig: () => api.get('/api/config'),
  reloadConfig: () => api.post('/api/config/reload'),
}
