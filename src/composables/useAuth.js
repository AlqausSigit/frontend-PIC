import { storeToRefs } from 'pinia';
import { useAuthStore } from '@/stores/auth';

export function useAuth() {
  const store = useAuthStore();
  const { currentUser, isAuthenticated, userRole } = storeToRefs(store);
  
  return {
    currentUser,
    isAuthenticated,
    userRole,
    login: (username, password) => store.login(username, password),
    logout: () => store.logout(),
    checkAuth: () => store.checkAuth()
  };
}

export default useAuth;
