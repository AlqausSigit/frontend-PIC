import { defineStore } from 'pinia';
import transaksiApi from '@/api/transaksi';

export const useTransaksiStore = defineStore('transaksi', {
  state: () => ({
    pickupsList: [],
    returnsList: [],
    loading: false
  }),
  
  actions: {
    fetchPickups() {
      this.loading = true;
      try {
        this.pickupsList = transaksiApi.getPickups();
      } finally {
        this.loading = false;
      }
    },
    
    fetchReturns() {
      this.loading = true;
      try {
        this.returnsList = transaksiApi.getReturns();
      } finally {
        this.loading = false;
      }
    },
    
    addPickup(data) {
      const res = transaksiApi.inputPengambilan(data);
      if (res.success) {
        this.fetchPickups();
      }
      return res;
    },
    
    addReturn(data) {
      const res = transaksiApi.inputPengembalian(data);
      if (res.success) {
        this.fetchReturns();
      }
      return res;
    }
  }
});
