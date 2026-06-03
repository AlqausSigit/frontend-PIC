import http from '@/plugins/axios'

export async function getOverview() {
  const { data } = await http.get('/dashboard/admin')
  return {
    totalSiswa: data.totalSiswa ?? 0,
    sudahMengambil: data.sudahMengambil ?? 0,
    belumMengambil: data.belumMengambil ?? 0,
    rantangKembali: data.rantangKembali ?? 0,
    chartRingkasan: data.chartRingkasan || {
      sudahMengambilPercent: 0,
      belumMengambilPercent: 0,
      sudahMengambilCount: 0,
      belumMengambilCount: 0
    },
    chartGizi: data.chartGizi || []
  }
}

export async function getStudentDashboard() {
  const { data } = await http.get('/dashboard/siswa')
  return {
    totalAmbil: data.total_ambil ?? 0,
    kaloriMinggu: data.kalori_minggu ?? 0,
    healthScore: data.health_score ?? 0,
    todayNutrition: data.today_nutrition || { karbohidrat: 0, protein: 0, lemak: 0, serat: 0 },
    menuHariIni: data.menu_hari_ini || null,
    history: data.history || []
  }
}
