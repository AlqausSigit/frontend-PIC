import authService from '@/services/authService';

export default function siswa({ next }) {
  const user = authService.getCurrentUser();
  
  if (!user || user.role_raw !== 'siswa') {
    if (user) {
      return next('/dashboard');
    }
    return next('/login');
  }
  
  return next();
}
