import authService from '@/services/authService';

export default function guest({ next }) {
  if (authService.isAuthenticated()) {
    const user = authService.getCurrentUser();
    if (user && user.role_raw === 'siswa') {
      return next('/siswa/dashboard');
    }
    if (user && (user.role_raw === 'admin' || user.role_raw === 'petugas')) {
      return next('/dashboard');
    }
    // Invalid role or corrupted user data, clear it.
    authService.logout();
  }
  return next();
}
