import { ref } from 'vue';
import presensiApi from '@/api/presensi';

export function usePresensi() {
  const presensiList = ref([]);
  const loading = ref(false);
  
  const fetchPresensi = () => {
    loading.value = true;
    try {
      presensiList.value = presensiApi.getAll();
    } finally {
      loading.value = false;
    }
  };
  
  const recordPresensi = (data) => {
    const res = presensiApi.create(data);
    if (res) {
      fetchPresensi();
    }
    return res;
  };
  
  return {
    presensiList,
    loading,
    fetchPresensi,
    recordPresensi
  };
}

export default usePresensi;
