import http from '@/plugins/axios'
import { mapAktivitas } from './mappers'

export async function getAll() {
  const { data } = await http.get('/aktivitas')
  const list = Array.isArray(data) ? data : data.data || []
  return list.map(mapAktivitas)
}
