import { defineStore } from 'pinia'

const TOKEN_KEY = 'auth_token'

function encodeToken(username: string, password: string): string {
  return btoa(`${username}:${password}`)
}

function decodeToken(token: string): { username: string; password: string } {
  try {
    const decoded = atob(token)
    const [username, password] = decoded.split(':')
    return { username: username || '', password: password || '' }
  } catch {
    return { username: '', password: '' }
  }
}

export const useAuthStore = defineStore('auth', {
  state: () => {
    const token = sessionStorage.getItem(TOKEN_KEY) || ''
    const { username, password } = token ? decodeToken(token) : { username: '', password: '' }
    return {
      token,
      username,
      password,
    }
  },
  getters: {
    isAuthenticated: (state): boolean => !!state.token && !!state.username && !!state.password,
    authHeader: (state): string => {
      if (!state.token) {
        return ''
      }
      return `Basic ${state.token}`
    },
  },
  actions: {
    login(username: string, password: string) {
      const token = encodeToken(username, password)
      this.token = token
      this.username = username
      this.password = password
      sessionStorage.setItem(TOKEN_KEY, token)
    },
    logout() {
      this.token = ''
      this.username = ''
      this.password = ''
      sessionStorage.removeItem(TOKEN_KEY)
    },
  },
})
