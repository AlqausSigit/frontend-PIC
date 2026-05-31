import authService from '@/services/authService';

export default function auth({ next }) {
  if (!authService.isAuthenticated()) {
    return next('/login');
  }
  return next();
}
