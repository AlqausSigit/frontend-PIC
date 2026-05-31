import { getDB, saveDB, logActivity } from './mockDb';

const PRESENSI_KEY = 'atlas_presensi';

const INITIAL_PRESENSI = [
  { id: '1', date: '2026-05-28', time: '07:15', nis: '2201010001', name: 'Andi Pratama', kelas: '8A', status: 'Hadir' },
  { id: '2', date: '2026-05-28', time: '07:18', nis: '2201010002', name: 'Siti Aisyah', kelas: '7B', status: 'Hadir' },
  { id: '3', date: '2026-05-28', time: '07:22', nis: '2201010003', name: 'Budi Santoso', kelas: '8B', status: 'Hadir' },
  { id: '4', date: '2026-05-28', time: '07:25', nis: '2201010005', name: 'Rizky Maulana', kelas: '9A', status: 'Hadir' }
];

export const presensiApi = {
  getAll() {
    let data = localStorage.getItem(PRESENSI_KEY);
    if (!data) {
      localStorage.setItem(PRESENSI_KEY, JSON.stringify(INITIAL_PRESENSI));
      return INITIAL_PRESENSI;
    }
    return JSON.parse(data);
  },
  
  create(data) {
    const db = this.getAll();
    const newPresensi = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().slice(0, 5),
      status: 'Hadir',
      ...data
    };
    db.unshift(newPresensi);
    localStorage.setItem(PRESENSI_KEY, JSON.stringify(db));
    logActivity('Petugas', 'Presensi', `Mencatat presensi siswa: ${data.name || data.nis}`);
    return newPresensi;
  }
};

export default presensiApi;
