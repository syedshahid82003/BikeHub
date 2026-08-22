import axios from 'axios'

const API = axios.create({
    baseURL: 'https://bikehub-4b9v.onrender.com',
})

// Automatically attach Authorization header from localStorage
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

export default API

const BASE_URL = 'https://bikehub-4b9v.onrender.com'

/**
 * Builds a full image URL from a relative or absolute path.
 */
export function imgUrl(path) {
    if (!path) return ''
    if (path.startsWith('http')) return path
    return `${BASE_URL}${path}`
}