// API Service with configurable baseURL
const API_CONFIG = {
  baseURL: 'http://localhost:3001' // Change this to your API endpoint
}

class ApiService {
  constructor(config) {
    this.baseURL = config.baseURL
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    }

    try {
      const response = await fetch(url, config)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      return { data, error: null }
    } catch (error) {
      console.error('API Error:', error)
      return { data: null, error: error.message }
    }
  }

  async get(endpoint) {
    return this.request(endpoint, {
      method: 'GET'
    })
  }

  async post(endpoint, body) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(body)
    })
  }

  async put(endpoint, body) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(body)
    })
  }

  async delete(endpoint) {
    return this.request(endpoint, {
      method: 'DELETE'
    })
  }
}

export const api = new ApiService(API_CONFIG)

// Export individual methods for convenience
export const apiGet = (endpoint) => api.get(endpoint)
export const apiPost = (endpoint, body) => api.post(endpoint, body)
export const apiPut = (endpoint, body) => api.put(endpoint, body)
export const apiDelete = (endpoint) => api.delete(endpoint)