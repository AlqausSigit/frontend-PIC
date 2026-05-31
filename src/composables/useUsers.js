import { storeToRefs } from 'pinia';
import { useUsersStore } from '@/stores/users';

export function useUsers() {
  const store = useUsersStore();
  const { siswaList, penggunaList, loading } = storeToRefs(store);
  
  return {
    siswaList,
    penggunaList,
    loading,
    fetchSiswa: () => store.fetchSiswa(),
    createSiswa: (data) => store.createSiswa(data),
    updateSiswa: (id, data) => store.updateSiswa(id, data),
    deleteSiswa: (id) => store.deleteSiswa(id),
    fetchPengguna: () => store.fetchPengguna(),
    createPengguna: (data) => store.createPengguna(data),
    updatePengguna: (id, data) => store.updatePengguna(id, data),
    deletePengguna: (id) => store.deletePengguna(id)
  };
}

export default useUsers;
