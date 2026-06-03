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

function resolveRole(roleName) {
  const r = (roleName || '').toLowerCase()
  if (r === 'administrator' || r === 'admin') return 'admin'
  if (r === 'siswa') return 'siswa'
  return 'petugas' // Default to petugas
}

export async function createPengguna(payload) {
  const role = resolveRole(payload.role)
  const body = {
    nama: payload.name || payload.nama,
    role,
    gender: payload.gender,
    phone: payload.phone
  }

  if (role === 'siswa') {
    body.nis = payload.nis
    body.kelas = payload.kelas
  } else {
    body.username = payload.username
    body.password = payload.password || 'password123'
    body.email = payload.email
  }

  await http.post('/users', body)
  const list = await getPenggunaAll()
  return list.find((u) => u.username === (payload.username || payload.nis)) || { success: true }
}

export async function updatePengguna(id, payload) {
  const role = resolveRole(payload.role)
  const body = {
    nama: payload.name || payload.nama,
    role,
    gender: payload.gender,
    phone: payload.phone
  }

  if (role === 'siswa') {
    body.nis = payload.nis
    body.kelas = payload.kelas
  } else {
    body.username = payload.username
    if (payload.password) body.password = payload.password
    body.email = payload.email
  }

  await http.put(`/users/${id}`, body)
  const list = await getPenggunaAll()
  return list.find((u) => u.id === Number(id) || u.id === id) || { success: true }
}

export async function deletePengguna(id) {
  await http.delete(`/users/${id}`)
  return true
}

export async function createSiswa(payload) {
  const body = {
    nama: payload.name || payload.nama,
    role: 'siswa',
    nis: payload.nis,
    kelas: payload.kelas,
    gender: payload.gender,
    phone: payload.phone
  }
  await http.post('/users', body)
  const list = await getSiswaAll()
  return list.find((s) => s.nis === payload.nis) || { success: true }
}

export async function updateSiswa(id, payload) {
  const body = {
    nama: payload.name || payload.nama,
    role: 'siswa',
    nis: payload.nis,
    kelas: payload.kelas,
    gender: payload.gender,
    phone: payload.phone
  }
  await http.put(`/users/${id}`, body)
  const list = await getSiswaAll()
  return list.find((s) => s.id === String(id) || s.id === id) || { success: true }
}

export async function deleteSiswa(id) {
  await http.delete(`/users/${id}`)
  return true
}
