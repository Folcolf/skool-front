import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    username: sessionStorage.getItem('auth_username') || '',
    password: sessionStorage.getItem('auth_password') || '',
  }),
  getters: {
    isAuthenticated: (state): boolean => !!state.username && !!state.password,
    authHeader: (state): string => {
      if (!state.username || !state.password) {return '';}
      const token = btoa(`${state.username}:${state.password}`);
      return `Basic ${token}`;
    },
  },
  actions: {
    login(username: string, password: string) {
      this.username = username;
      this.password = password;
      sessionStorage.setItem('auth_username', username);
      sessionStorage.setItem('auth_password', password);
    },
    logout() {
      this.username = '';
      this.password = '';
      sessionStorage.removeItem('auth_username');
      sessionStorage.removeItem('auth_password');
    },
  },
});
