import aiApi from '@/api/ai';
import { useToast } from '@/plugins/toast';

export const aiService = {
  /**
   * Triggers AI calorie/nutrition detection on a food photo.
   */
  async detectFoodCalories(file) {
    const toast = useToast();
    toast.info('Memulai analisis nutrisi gambar... 🤖');
    try {
      const res = await aiApi.detectCalories(file);
      if (res.success) {
        toast.success('Analisis AI nutrisi selesai! 📊');
      } else {
        toast.error('Gagal menganalisis nutrisi gambar.');
      }
      return res;
    } catch (e) {
      toast.error('Terjadi kesalahan saat memproses gambar.');
      return { success: false, message: e.message };
    }
  },

  /**
   * Triggers AI food waste percentage detection on leftovers.
   */
  async detectFoodWaste(file) {
    const toast = useToast();
    toast.info('Memulai analisis sisa makanan (food waste)... ♻️');
    try {
      const res = await aiApi.detectFoodWaste(file);
      if (res.success) {
        toast.success('Analisis food waste selesai! ♻️');
      } else {
        toast.error('Gagal menganalisis sisa makanan.');
      }
      return res;
    } catch (e) {
      toast.error('Terjadi kesalahan saat memproses gambar.');
      return { success: false, message: e.message };
    }
  }
};

export default aiService;
