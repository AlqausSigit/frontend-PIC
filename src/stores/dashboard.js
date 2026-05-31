import { defineStore } from 'pinia';
import dashboardApi from '@/api/dashboard';

export const useDashboardStore = defineStore('dashboard', {
  state: () => ({
    stats: null,
    loading: false
  }),
  
  actions: {
    fetchStats() {
      this.loading = true;
      try {
        this.stats = dashboardApi.getOverview();
      } catch (e) {
        console.error('Error loading dashboard stats:', e);
      } finally {
        this.loading = false;
      }
    }
  }
});
