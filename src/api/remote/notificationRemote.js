import http from '@/plugins/axios'
import { mapAktivitas } from './mappers'

export async function getAll() {
  const { data } = await http.get('/notifikasi')
  const list = Array.isArray(data) ? data : data.data || []
  return list.map((row, index) => {
    const mapped = mapAktivitas(row)
    return {
      id: mapped.id ?? index,
      type: 'info',
      message: mapped.description || mapped.activity || 'Aktivitas sistem',
      time: mapped.time || 'Baru saja'
    }
  })
}
