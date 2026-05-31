import transaksiApi from '@/api/transaksi';
import { useToast } from '@/plugins/toast';

export const transaksiService = {
  /**
   * Retrieves all transaction histories.
   */
  getAllTransactions() {
    return transaksiApi.getAll();
  },

  /**
   * Processes retrieval of food boxes by students.
   */
  inputPengambilan(data) {
    const toast = useToast();
    const res = transaksiApi.inputPengambilan(data);
    if (res.success) {
      toast.success(res.message || 'Pengambilan MBG berhasil dicatat! 🍱');
    } else {
      toast.error(res.message || 'Gagal mencatat pengambilan.');
    }
    return res;
  },

  /**
   * Processes return of food boxes, noting condition.
   */
  inputPengembalian(data) {
    const toast = useToast();
    const res = transaksiApi.inputPengembalian(data);
    if (res.success) {
      toast.success(res.message || 'Pengembalian wadah berhasil dicatat! 📤');
    } else {
      toast.error(res.message || 'Gagal mencatat pengembalian.');
    }
    return res;
  }
};

export default transaksiService;
