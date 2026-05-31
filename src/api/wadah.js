import { getDB, saveDB, logActivity, TABLES } from './mockDb';
import { apiCall } from './bridge';
import * as wadahRemote from './remote/wadahRemote';

function mockGetAll() {
  const list = getDB(TABLES.BOX_WADAH);
  return list.map(b => ({
    id: b.id,
    kode_unik: b.kode_unik,
    code: b.kode_unik,
    jumlah_box: b.jumlah_box,
    status_box: b.status_box,
    status: b.status_box === 'tersedia' ? 'Tersedia' : b.status_box === 'dipakai' ? 'Dipakai' : 'Rusak',
    condition: b.status_box === 'rusak' ? 'Rusak' : 'Baik',
    type: 'Rantang Stainless',
    description: b.status_box === 'dipakai' ? 'Sedang dipakai oleh kelas' : 'Tersedia di rak'
  }));
}

function mockCreate(data) {
  const db = getDB(TABLES.BOX_WADAH);
  const newId = db.length > 0 ? Math.max(...db.map(w => w.id)) + 1 : 1;
  const newWadah = {
    id: newId,
    kode_unik: data.code || data.kode_unik || 'BOX-TEMP',
    jumlah_box: Number(data.jumlah_box || 30),
    status_box: data.status_box || 'tersedia'
  };
  db.push(newWadah);
  saveDB(TABLES.BOX_WADAH, db);
  logActivity(1, 'Tambah Wadah', `Menambahkan wadah baru: ${newWadah.kode_unik}`);
  return {
    ...newWadah,
    code: newWadah.kode_unik,
    status: 'Tersedia',
    condition: 'Baik',
    type: 'Rantang Stainless',
    description: 'Tersedia di rak'
  };
}

function mockUpdate(id, data) {
  const db = getDB(TABLES.BOX_WADAH);
  const index = db.findIndex(w => w.id === Number(id) || w.id === id);
  if (index !== -1) {
    db[index].kode_unik = data.code || data.kode_unik || db[index].kode_unik;
    db[index].jumlah_box = Number(data.jumlah_box || db[index].jumlah_box);
    if (data.status) {
      db[index].status_box = data.status.toLowerCase() === 'tersedia' ? 'tersedia' : data.status.toLowerCase() === 'dipakai' ? 'dipakai' : 'rusak';
    } else if (data.status_box) {
      db[index].status_box = data.status_box;
    }
    saveDB(TABLES.BOX_WADAH, db);
    logActivity(1, 'Edit Wadah', `Mengubah wadah: ${db[index].kode_unik}`);
    return {
      ...db[index],
      code: db[index].kode_unik,
      status: db[index].status_box === 'tersedia' ? 'Tersedia' : db[index].status_box === 'dipakai' ? 'Dipakai' : 'Rusak',
      condition: db[index].status_box === 'rusak' ? 'Rusak' : 'Baik',
      type: 'Rantang Stainless',
      description: db[index].status_box === 'dipakai' ? 'Sedang dipakai oleh kelas' : 'Tersedia di rak'
    };
  }
  return null;
}

function mockDelete(id) {
  const db = getDB(TABLES.BOX_WADAH);
  const idx = db.findIndex(w => w.id === Number(id) || w.id === id);
  if (idx !== -1) {
    const code = db[idx].kode_unik;
    db.splice(idx, 1);
    saveDB(TABLES.BOX_WADAH, db);
    logActivity(1, 'Hapus Wadah', `Menghapus wadah: ${code}`);
    return true;
  }
  return false;
}

export const wadahApi = {
  getAll: apiCall(mockGetAll, wadahRemote.getAll),
  create: apiCall(mockCreate, wadahRemote.create),
  update: apiCall(mockUpdate, wadahRemote.update),
  delete: apiCall(mockDelete, wadahRemote.remove)
};

export default wadahApi;
