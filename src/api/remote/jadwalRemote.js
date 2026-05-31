import http from '@/plugins/axios'
import { mapJadwal } from './mappers'

export async function getAll() {
  const { data } = await http.get('/jadwal-menu')
  const list = Array.isArray(data) ? data : data.data || []
  return list.map(mapJadwal)
}

export async function getHariIni() {
  const { data } = await http.get('/menu-hari-ini')
  return mapJadwal(data)
}

export async function create(payload) {
  await http.post('/jadwal-menu', {
    tanggal: payload.date,
    nama_menu: payload.menu,
    kalori: parseInt(String(payload.kalori).replace(/\D/g, ''), 10) || 0
  })
  return payload
}
