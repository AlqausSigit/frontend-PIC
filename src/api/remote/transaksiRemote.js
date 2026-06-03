import http from '@/plugins/axios'
import { mapTransaksiPickup, mapTransaksiReturn } from './mappers'

export async function fetchAll() {
  const { data } = await http.get('/transaksi')
  return Array.isArray(data) ? data : []
}

export async function getPickups() {
  const list = await fetchAll()
  return list
    .filter((t) => t.status === 'diambil' || t.status === 'dikembalikan')
    .map(mapTransaksiPickup)
}

export async function getReturns() {
  const list = await fetchAll()
  return list.filter((t) => t.status === 'dikembalikan').map(mapTransaksiReturn)
}

export async function inputPengambilan(form) {
  try {
    const config = JSON.parse(localStorage.getItem('atlas_config') || '{}')
    const currentUser = config.currentUser

    let kelasId = 1
    let jumlahPorsi = 30

    if (currentUser && currentUser.role_raw === 'siswa') {
      kelasId = currentUser.kelas_id || 1
      jumlahPorsi = 1
    } else {
      const kelasList = await http.get('/kelas')
      const kelas = kelasList.data
      kelasId = Array.isArray(kelas) && kelas[0] ? kelas[0].id : 1
    }

    await http.post('/mbg/ambil', {
      kelas_id: kelasId,
      jumlah_porsi: jumlahPorsi
    })
    return { success: true }
  } catch (err) {
    return {
      success: false,
      message: err.response?.data?.message || 'Gagal mencatat pengambilan'
    }
  }
}

export async function inputPengembalian(form) {
  try {
    const list = await fetchAll()
    const open = list.find((t) => t.status === 'diambil')
    if (!open) {
      return { success: false, message: 'Tidak ada transaksi yang perlu dikembalikan' }
    }
    await http.post(`/mbg/kembali/${open.id}`)
    return { success: true }
  } catch (err) {
    return {
      success: false,
      message: err.response?.data?.message || 'Gagal mencatat pengembalian'
    }
  }
}
