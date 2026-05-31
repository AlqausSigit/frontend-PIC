import http from '@/plugins/axios'
import { mapWadah } from './mappers'

export async function getAll() {
  const { data } = await http.get('/wadah')
  const list = Array.isArray(data) ? data : data.data || []
  return list.map(mapWadah)
}

export async function create(payload) {
  const { data } = await http.post('/wadah', {
    jumlah_box: Number(payload.jumlah_box || 30),
    kode_box: payload.code || payload.kode_unik,
    status_box: payload.status_box || 'tersedia'
  })
  return mapWadah(data.data || data)
}

export async function update(id, payload) {
  const { data } = await http.put(`/wadah/${id}`, payload)
  return mapWadah(data.data || data)
}

export async function remove(id) {
  await http.delete(`/wadah/${id}`)
  return true
}
