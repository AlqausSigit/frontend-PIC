import { getDB, saveDB, logActivity, TABLES, seedGuruIfEmpty } from './mockDb';

export const guruApi = {
  getAll() {
    seedGuruIfEmpty();
    return getDB(TABLES.GURU) || [];
  },
  getById(id) {
    return getDB(TABLES.GURU).find((g) => g.id === String(id) || g.id === id);
  },
  create(data) {
    const db = getDB(TABLES.GURU);
    const kode = (data.kode || '').trim().toUpperCase();
    if (db.some((g) => g.kode.toUpperCase() === kode)) {
      return { success: false, message: 'Kode ruang sudah terdaftar' };
    }
    const newId = db.length > 0 ? Math.max(...db.map((g) => Number(g.id) || 0)) + 1 : 1;
    const record = {
      id: String(newId),
      kode,
      nama: (data.nama || '').trim(),
      kategori: data.kategori || 'Guru',
      status: data.status || 'Aktif'
    };
    db.unshift(record);
    saveDB(TABLES.GURU, db);
    logActivity(1, 'Tambah Guru', `Menambahkan guru: ${record.nama} (${record.kode})`);
    return { success: true, data: record };
  },
  update(id, data) {
    const db = getDB(TABLES.GURU);
    const index = db.findIndex((g) => g.id === String(id) || g.id === id);
    if (index === -1) return null;

    const kode = (data.kode || db[index].kode).trim().toUpperCase();
    const duplicate = db.find(
      (g, i) => i !== index && g.kode.toUpperCase() === kode
    );
    if (duplicate) {
      return { success: false, message: 'Kode ruang sudah dipakai guru lain' };
    }

    db[index] = {
      ...db[index],
      kode,
      nama: (data.nama || db[index].nama).trim(),
      kategori: data.kategori || db[index].kategori,
      status: data.status || db[index].status
    };
    saveDB(TABLES.GURU, db);
    logActivity(1, 'Edit Guru', `Mengubah data guru: ${db[index].nama}`);
    return { success: true, data: db[index] };
  },
  delete(id) {
    const db = getDB(TABLES.GURU);
    const guru = db.find((g) => g.id === String(id) || g.id === id);
    if (!guru) return false;
    saveDB(
      TABLES.GURU,
      db.filter((g) => g.id !== String(id) && g.id !== id)
    );
    logActivity(1, 'Hapus Guru', `Menghapus guru: ${guru.nama}`);
    return true;
  }
};

export default guruApi;
