import authService from '@/services/authService';

export default function guest({ next }) {
  if (authService.isAuthenticated()) {
    const user = authService.getCurrentUser();
    if (user && user.role_raw === 'siswa') {
      return next('/siswa/dashboard');
    }
    return next('/dashboard');
  }
  return next();
}
