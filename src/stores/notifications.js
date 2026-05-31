import { defineStore } from 'pinia';
import notificationApi from '@/api/notification';

export const useNotificationsStore = defineStore('notifications', {
  state: () => ({
    notificationsList: [],
    loading: false
  }),
  
  getters: {
    notificationsCount: (state) => state.notificationsList.length
  },
  
  actions: {
    fetchNotifications() {
      this.loading = true;
      try {
        this.notificationsList = notificationApi.getAll();
      } finally {
        this.loading = false;
      }
    },
    
    addNotification(type, message) {
      const newNotif = notificationApi.create(type, message);
      if (newNotif) {
        this.fetchNotifications();
      }
      return newNotif;
    },
    
    clearAll() {
      const success = notificationApi.clearAll();
      if (success) {
        this.notificationsList = [];
      }
      return success;
    }
  }
});
