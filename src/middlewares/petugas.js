import authService from '@/services/authService';

export default function petugas({ next }) {
  const user = authService.getCurrentUser();
  
  if (!user || (user.role_raw !== 'petugas' && user.role_raw !== 'admin')) {
    if (user && user.role_raw === 'siswa') {
      return next('/siswa/dashboard');
    }
    return next('/login');
  }
  
  return next();
}
