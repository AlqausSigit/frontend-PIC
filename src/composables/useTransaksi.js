import { storeToRefs } from 'pinia';
import { useTransaksiStore } from '@/stores/transaksi';

export function useTransaksi() {
  const store = useTransaksiStore();
  const { pickupsList, returnsList, loading } = storeToRefs(store);
  
  return {
    pickupsList,
    returnsList,
    loading,
    fetchPickups: () => store.fetchPickups(),
    fetchReturns: () => store.fetchReturns(),
    addPickup: (data) => store.addPickup(data),
    addReturn: (data) => store.addReturn(data)
  };
}

export default useTransaksi;
