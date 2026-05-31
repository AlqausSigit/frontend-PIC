import authService from '@/services/authService';

export default function admin({ next }) {
  const user = authService.getCurrentUser();

  if (!user || user.role_raw !== 'admin') {
    if (user?.role_raw === 'siswa') {
      return next({ path: '/siswa/dashboard', replace: true });
    }
    return next({ path: '/dashboard', replace: true });
  }

  return next();
}
