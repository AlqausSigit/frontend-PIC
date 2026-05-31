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
