import { getDB, saveDB, logActivity, TABLES } from './mockDb';
import { apiCall } from './bridge';
import * as kelasRemote from './remote/kelasRemote';

function mockGetAll() {
    const list = getDB(TABLES.KELAS);
    // Translate properties to match UI components
    return list.map(c => ({
      id: c.id,
      nama_kelas: c.nama_kelas,
      name: c.nama_kelas, // legacy alias
      jurusan: c.jurusan,
      jumlah_siswa: c.jumlah_siswa,
      studentCount: c.jumlah_siswa, // legacy alias
      waliKelas: c.waliKelas || 'Wali Kelas -' // mock fallback since not in db
    }));
}

function mockCreate(data) {
    const db = getDB(TABLES.KELAS);
    const newId = db.length > 0 ? Math.max(...db.map(c => c.id)) + 1 : 1;
    const newKelas = {
      id: newId,
      nama_kelas: data.name || data.nama_kelas || 'Kelas Baru',
      jurusan: data.jurusan || 'TJKT',
      jumlah_siswa: Number(data.studentCount || data.jumlah_siswa || 0),
      waliKelas: data.waliKelas || 'Wali Kelas -'
    };
    db.push(newKelas);
    saveDB(TABLES.KELAS, db);
    
    logActivity(1, 'Tambah Kelas', `Menambahkan kelas baru: ${newKelas.nama_kelas}`);
    return {
      ...newKelas,
      name: newKelas.nama_kelas,
      studentCount: newKelas.jumlah_siswa
    };
}

function mockUpdate(id, data) {
    const db = getDB(TABLES.KELAS);
    const index = db.findIndex(c => c.id === Number(id) || c.id === id);
    if (index !== -1) {
      db[index].nama_kelas = data.name || data.nama_kelas || db[index].nama_kelas;
      db[index].jurusan = data.jurusan || db[index].jurusan;
      db[index].jumlah_siswa = Number(data.studentCount || data.jumlah_siswa || db[index].jumlah_siswa);
      db[index].waliKelas = data.waliKelas || db[index].waliKelas || 'Wali Kelas -';
      
      saveDB(TABLES.KELAS, db);
      logActivity(1, 'Edit Kelas', `Mengubah data kelas: ${db[index].nama_kelas}`);
      return {
        ...db[index],
        name: db[index].nama_kelas,
        studentCount: db[index].jumlah_siswa
      };
    }
    return null;
}

function mockDelete(id) {
    const db = getDB(TABLES.KELAS);
    const idx = db.findIndex(c => c.id === Number(id) || c.id === id);
    if (idx !== -1) {
      const name = db[idx].nama_kelas;
      db.splice(idx, 1);
      saveDB(TABLES.KELAS, db);
      logActivity(1, 'Hapus Kelas', `Menghapus kelas: ${name}`);
      return true;
    }
    return false;
}

export const kelasApi = {
  getAll: apiCall(mockGetAll, kelasRemote.getAll),
  create: apiCall(mockCreate, kelasRemote.create),
  update: apiCall(mockUpdate, kelasRemote.update),
  delete: apiCall(mockDelete, kelasRemote.remove)
};

export default kelasApi;
