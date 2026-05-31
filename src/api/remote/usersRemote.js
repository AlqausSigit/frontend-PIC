import http from '@/plugins/axios'
import { mapApiUser, mapSiswaFromUser } from './mappers'

export async function getPenggunaAll() {
  const { data } = await http.get('/users')
  const list = Array.isArray(data) ? data : data.data || []
  return list.map((u) => mapApiUser(u))
}

export async function getSiswaAll() {
  const { data } = await http.get('/cek-siswa')
  const list = Array.isArray(data) ? data : data.data || []
  return list.map(mapSiswaFromUser)
}

export async function createPengguna(payload) {
  const role =
    payload.role === 'Administrator' || payload.role === 'admin' ? 'admin' : 'petugas'
  await http.post('/users', {
    nama: payload.name || payload.nama,
    username: payload.username,
    password: payload.password || 'password123',
    role
  })
  const list = await getPenggunaAll()
  return list.find((u) => u.username === payload.username) || { success: true }
}

export async function updatePengguna(id, payload) {
  const role =
    payload.role === 'Administrator' || payload.role === 'admin' ? 'admin' : 'petugas'
  const body = {
    nama: payload.name || payload.nama,
    username: payload.username,
    role
  }
  if (payload.password) body.password = payload.password
  await http.put(`/users/${id}`, body)
  const list = await getPenggunaAll()
  return list.find((u) => u.id === Number(id) || u.id === id) || { success: true }
}

export async function deletePengguna(id) {
  await http.delete(`/users/${id}`)
  return true
}
