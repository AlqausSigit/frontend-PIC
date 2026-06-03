import { getDB, TABLES } from './mockDb';
import dashboardAnalytics from './dashboardAnalytics';
import { apiCall } from './bridge';
import * as dashboardRemote from './remote/dashboardRemote';

function mockGetOverview() {
    const classes = getDB(TABLES.KELAS);
    const txs = getDB(TABLES.TRANSAKSI_MBGS);
    
    // Calculate total students dynamically from classes table
    const totalSiswa = classes.reduce((sum, c) => sum + (Number(c.jumlah_siswa) || 0), 0) || 173;
    
    // Calculate taken/remaining portions from transactions today
    const todayStr = new Date().toISOString().slice(0, 10);
    const todayTxs = txs.filter(t => t.tanggal === todayStr);
    
    const sudahMengambil = todayTxs.reduce((sum, t) => sum + (Number(t.jumlah_porsi) || 0), 0);
    const belumMengambil = Math.max(0, totalSiswa - sudahMengambil);
    const rantangKembali = todayTxs
      .filter(t => t.status === 'dikembalikan')
      .reduce((sum, t) => sum + (Number(t.jumlah_porsi) || 0), 0);
    
    // Map class portions to chart data
    const chartGizi = classes.map(c => {
      const classTx = todayTxs.find(t => t.kelas_id === c.id);
      const sudah = classTx ? Number(classTx.jumlah_porsi) : 0;
      const belum = Math.max(0, Number(c.jumlah_siswa) - sudah);
      return {
        kelas: c.nama_kelas,
        total: c.jumlah_siswa,
        sudah,
        belum
      };
    });

    const sudahPercent = Math.round((sudahMengambil / totalSiswa) * 100) || 0;
    const belumPercent = 100 - sudahPercent;

    return {
      totalSiswa,
      sudahMengambil,
      belumMengambil,
      rantangKembali: rantangKembali || Math.round(sudahMengambil * 0.5), // fallback mock return logic
      chartRingkasan: {
        sudahMengambilPercent: sudahPercent,
        belumMengambilPercent: belumPercent,
        sudahMengambilCount: sudahMengambil,
        belumMengambilCount: belumMengambil
      },
      chartGizi
    };
}

function mockGetStudentDashboard() {
  return {
    totalAmbil: 18,
    kaloriMinggu: 3850,
    healthScore: 92,
    todayNutrition: { karbohidrat: 78, protein: 62, lemak: 45, serat: 55 },
    menuHariIni: { menu: 'Nasi Liwet, Ayam Bakar, Lalapan, Apel', kalori: '620 kkal' },
    history: [
      { type: 'ambil', label: 'Ambil MBG', time: '07:12', date: 'Hari ini' },
      { type: 'feedback', label: 'Beri Umpan Balik', time: '13:05', date: 'Kemarin' },
      { type: 'kembali', label: 'Kembalikan wadah', time: '12:50', date: 'Kemarin' }
    ]
  };
}

export const dashboardApi = {
  getOverview: apiCall(mockGetOverview, dashboardRemote.getOverview),
  getStudentDashboard: apiCall(mockGetStudentDashboard, dashboardRemote.getStudentDashboard),

  async getSmartToday() {
    const overview = await this.getOverview();
    return dashboardAnalytics.getSmartToday(overview);
  },
  getWeeklyTrends() {
    return dashboardAnalytics.getWeeklyTrends();
  },
  getLiveClassStatus() {
    return dashboardAnalytics.getLiveClassStatus();
  },
  getFoodWasteHeatmap() {
    return dashboardAnalytics.getFoodWasteHeatmap();
  },
  getAiAnalytics() {
    return dashboardAnalytics.getAiAnalytics();
  },
  getSystemHealth() {
    return dashboardAnalytics.getSystemHealth();
  },
  async getOperationalWarnings() {
    const overview = await this.getOverview();
    return dashboardAnalytics.getOperationalWarnings(overview);
  },
  getStudentPortalSummary(nis) {
    return dashboardAnalytics.getStudentPortalSummary(nis);
  }
};

export default dashboardApi;
