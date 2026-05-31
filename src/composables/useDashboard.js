import { storeToRefs } from 'pinia';
import { useDashboardStore } from '@/stores/dashboard';

export function useDashboard() {
  const store = useDashboardStore();
  const { stats, loading } = storeToRefs(store);
  
  return {
    stats,
    loading,
    fetchStats: () => store.fetchStats()
  };
}

export default useDashboard;
