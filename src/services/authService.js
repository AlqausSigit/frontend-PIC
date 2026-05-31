import authApi from '@/api/auth';

export const authService = {
  async login(username, password, role) {
    const res = await authApi.login(username, password, role);
    if (res.success && res.token) {
      localStorage.setItem('atlas_token', res.token);
    } else if (res.success) {
      localStorage.setItem('atlas_token', localStorage.getItem('atlas_token') || 'mock_sanctum_token');
    }
    return res;
  },

  async logout() {
    const res = await authApi.logout();
    localStorage.removeItem('atlas_token');
    return res;
  },

  getCurrentUser() {
    return authApi.getCurrentUser();
  },

  isAuthenticated() {
    return !!this.getCurrentUser();
  },

  hasRole(role) {
    const user = this.getCurrentUser();
    if (!user) return false;
    return user.role_raw === role.toLowerCase();
  }
};

export default authService;
