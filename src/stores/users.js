import { defineStore } from 'pinia';
import usersApi from '@/api/users';

export const useUsersStore = defineStore('users', {
  state: () => ({
    siswaList: [],
    penggunaList: [],
    loading: false
  }),
  
  actions: {
    fetchSiswa() {
      this.loading = true;
      try {
        this.siswaList = usersApi.siswa.getAll();
      } finally {
        this.loading = false;
      }
    },
    
    createSiswa(data) {
      const newSiswa = usersApi.siswa.create(data);
      if (newSiswa) {
        this.fetchSiswa();
      }
      return newSiswa;
    },
    
    updateSiswa(id, data) {
      const updated = usersApi.siswa.update(id, data);
      if (updated) {
        this.fetchSiswa();
      }
      return updated;
    },
    
    deleteSiswa(id) {
      const success = usersApi.siswa.delete(id);
      if (success) {
        this.fetchSiswa();
      }
      return success;
    },
    
    fetchPengguna() {
      this.loading = true;
      try {
        this.penggunaList = usersApi.pengguna.getAll();
      } finally {
        this.loading = false;
      }
    },
    
    createPengguna(data) {
      const newUser = usersApi.pengguna.create(data);
      if (newUser) {
        this.fetchPengguna();
      }
      return newUser;
    },
    
    updatePengguna(id, data) {
      const updated = usersApi.pengguna.update(id, data);
      if (updated) {
        this.fetchPengguna();
      }
      return updated;
    },
    
    deletePengguna(id) {
      const success = usersApi.pengguna.delete(id);
      if (success) {
        this.fetchPengguna();
      }
      return success;
    }
  }
});
