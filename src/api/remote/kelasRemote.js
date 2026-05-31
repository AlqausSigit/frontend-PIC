import http from '@/plugins/axios'
import { mapKelas } from './mappers'

export async function getAll() {
  const { data } = await http.get('/kelas')
  const list = Array.isArray(data) ? data : data.data || []
  return list.map(mapKelas)
}

export async function create(payload) {
  const { data } = await http.post('/kelas', {
    nama_kelas: payload.name || payload.nama_kelas,
    jurusan: payload.jurusan || 'TJKT',
    jumlah_siswa: Number(payload.studentCount || payload.jumlah_siswa || 0)
  })
  return mapKelas(data.data || data)
}

export async function update(id, payload) {
  const { data } = await http.put(`/kelas/${id}`, {
    nama_kelas: payload.name || payload.nama_kelas,
    jurusan: payload.jurusan,
    jumlah_siswa: Number(payload.studentCount || payload.jumlah_siswa || 0)
  })
  return mapKelas(data.data || data)
}

export async function remove(id) {
  await http.delete(`/kelas/${id}`)
  return true
}
