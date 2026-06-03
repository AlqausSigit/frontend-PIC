const ROLE_LABEL = {
  admin: 'Administrator',
  petugas: 'Petugas',
  siswa: 'Siswa'
}

export function mapRoleRaw(role) {
  return (role || '').toLowerCase()
}

export function mapRoleLabel(roleRaw) {
  return ROLE_LABEL[roleRaw] || roleRaw
}

export function mapApiUser(u, extra = {}) {
  const role_raw = mapRoleRaw(u.role)
  return {
    id: u.id,
    nama: u.nama,
    name: u.nama,
    username: u.username,
    email: u.email || null,
    role: mapRoleLabel(role_raw),
    role_raw,
    status: 'Aktif',
    kelas: u.kelas || 'XI TJKT 1',
    kelas_id: u.kelas_id,
    nis: u.nis || u.username,
    foto: u.foto || null,
    gender: u.gender || null,
    phone: u.phone || null,
    ...extra
  }
}

export function mapKelas(k) {
  return {
    id: k.id,
    nama_kelas: k.nama_kelas,
    name: k.nama_kelas,
    jurusan: k.jurusan || 'TJKT',
    jumlah_siswa: Number(k.jumlah_siswa) || 0,
    studentCount: Number(k.jumlah_siswa) || 0,
    waliKelas: k.wali_kelas || k.waliKelas || '-'
  }
}

export function mapWadah(b) {
  const kode = b.kode_unik || b.kode_box || `BOX-${b.id}`
  const status_box = b.status_box || 'tersedia'
  const statusMap = {
    tersedia: 'Tersedia',
    dipakai: 'Dipakai',
    rusak: 'Rusak',
    dicuci: 'Dicuci',
    hilang: 'Hilang'
  }
  return {
    id: b.id,
    kode_unik: kode,
    code: kode,
    jumlah_box: Number(b.jumlah_box) || 0,
    status_box,
    status: statusMap[status_box] || status_box,
    condition: status_box === 'rusak' ? 'Rusak' : 'Baik',
    type: 'Rantang Stainless',
    description: status_box === 'dipakai' ? 'Sedang dipakai' : 'Tersedia di rak'
  }
}

export function mapSiswaFromUser(u) {
  return {
    id: String(u.id),
    nis: u.username,
    name: u.nama,
    kelas: u.kelas || 'XI TJKT 1',
    gender: u.gender || 'Laki-laki',
    phone: u.phone || '',
    status: 'Belum Mengambil',
    wadah: ''
  }
}

export function mapJadwal(j) {
  if (!j) return null
  return {
    id: String(j.id),
    date: j.tanggal,
    menu: j.nama_menu || j.menu,
    kalori: j.kalori ? `${j.kalori} kkal` : '0 kkal',
    wasteLimit: j.waste_limit || '5%'
  }
}

export function mapAktivitas(log) {
  const text = log.aktivitas || ''
  const parts = text.includes(':') ? text.split(':') : [text, text]
  return {
    id: log.id,
    time: log.waktu ? String(log.waktu).slice(0, 5) : '08:00',
    user: 'Sistem',
    activity: parts[0].trim(),
    description: parts.slice(1).join(':').trim() || text
  }
}

export function mapTransaksiPickup(t) {
  return {
    id: t.id,
    time: t.jam_ambil ? String(t.jam_ambil).slice(0, 5) : '07:00',
    nis: t.box?.kode_box || t.box?.kode_unik || `BOX-${t.box_id}`,
    name: `Distribusi MBG (${t.jumlah_porsi} porsi)`,
    kelas: t.kelas?.nama_kelas || 'Umum',
    status: 'Sudah Mengambil',
    petugass: t.user?.nama || 'Petugas'
  }
}

export function mapTransaksiReturn(t) {
  return {
    id: t.id,
    time: t.jam_kembali ? String(t.jam_kembali).slice(0, 5) : '12:00',
    nis: t.box?.kode_box || t.box?.kode_unik || `BOX-${t.box_id}`,
    name: `Pengembalian Wadah (${t.jumlah_porsi} box)`,
    kelas: t.kelas?.nama_kelas || 'Umum',
    wadah: t.box?.kode_box || t.box?.kode_unik || `BOX-${t.box_id}`,
    status: 'Sudah Kembali',
    petugass: t.user?.nama || 'Petugas'
  }
}
