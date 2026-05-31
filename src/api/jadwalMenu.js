import { getDB, saveDB, TABLES } from './mockDb';
import { apiCall } from './bridge';
import * as jadwalRemote from './remote/jadwalRemote';

function mockGetAll() {
  return getDB(TABLES.JADWAL);
}

function mockCreate(data) {
  const db = getDB(TABLES.JADWAL);
  const newJadwal = {
    id: Date.now().toString(),
    ...data
  };
  db.push(newJadwal);
  saveDB(TABLES.JADWAL, db);
  return newJadwal;
}

export const jadwalMenuApi = {
  getAll: apiCall(mockGetAll, jadwalRemote.getAll),
  getHariIni: apiCall(
    () => {
      const all = mockGetAll();
      const today = new Date().toISOString().slice(0, 10);
      return all.find(j => j.date === today) || all[0] || null;
    },
    jadwalRemote.getHariIni
  ),
  create: apiCall(mockCreate, jadwalRemote.create)
};

export default jadwalMenuApi;
