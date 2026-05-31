import { getDB, saveDB, TABLES } from './mockDb';
import { apiCall } from './bridge';
import * as notificationRemote from './remote/notificationRemote';

function mockGetAll() {
  return getDB(TABLES.NOTIFIKASI);
}

function mockCreate(type, message) {
  const db = getDB(TABLES.NOTIFIKASI);
  const newNotif = {
    id: Date.now().toString(),
    type,
    message,
    time: 'Baru saja'
  };
  db.unshift(newNotif);
  saveDB(TABLES.NOTIFIKASI, db);
  return newNotif;
}

function mockClearAll() {
  saveDB(TABLES.NOTIFIKASI, []);
  return true;
}

export const notificationApi = {
  getAll: apiCall(mockGetAll, notificationRemote.getAll),
  create: apiCall(mockCreate, async () => mockCreate('info', 'Notifikasi dari server')),
  clearAll: apiCall(mockClearAll, async () => true)
};

export default notificationApi;
