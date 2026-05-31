import { defineStore } from 'pinia';
import authService from '@/services/authService';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    currentUser: authService.getCurrentUser()
  }),

  getters: {
    isAuthenticated: (state) => !!state.currentUser,
    userRole: (state) => state.currentUser?.role || ''
  },

  actions: {
    async login(username, password, role) {
      const res = await authService.login(username, password, role);
      if (res.success) {
        this.currentUser = res.user;
      }
      return res;
    },

    async logout() {
      await authService.logout();
      this.currentUser = null;
    },

    checkAuth() {
      this.currentUser = authService.getCurrentUser();
    }
  }
});
