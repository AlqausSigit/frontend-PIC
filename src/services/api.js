// ATLAS Unified API Service Aggregator Gateway
// Bridges the new enterprise-style modular API folder with the legacy UI imports.

import authApi from '@/api/auth';
import usersApi from '@/api/users';
import kelasApi from '@/api/kelas';
import wadahApi from '@/api/wadah';
import transaksiApi from '@/api/transaksi';
import dashboardApi from '@/api/dashboard';
import sistemApi from '@/api/sistem';
import notificationApi from '@/api/notification';
import jadwalMenuApi from '@/api/jadwalMenu';
import presensiApi from '@/api/presensi';
import aiApi from '@/api/ai';
import guruApi from '@/api/guru';

import { getDB, TABLES, logActivity } from '@/api/mockDb';
import { apiCall } from '@/api/bridge';
import * as aktivitasRemote from '@/api/remote/aktivitasRemote';

function mockActivityGetAll() {
  const logs = getDB(TABLES.LOG_AKTIVITAS);
  const users = getDB(TABLES.USERS);
  return logs.map(l => {
    const user = users.find(u => u.id === l.user_id);
    return {
      id: l.id,
      time: l.waktu ? l.waktu.slice(0, 5) : '08:00',
      user: user ? user.nama : 'Petugas',
      activity: l.aktivitas.includes(':') ? l.aktivitas.split(':')[0] : 'Aktivitas',
      description: l.aktivitas.includes(':') ? l.aktivitas.split(':').slice(1).join(':').trim() : l.aktivitas
    };
  });
}

export const api = {
  auth: authApi,
  siswa: usersApi.siswa,
  guru: guruApi,
  pengguna: usersApi.pengguna,
  kelas: kelasApi,
  wadah: wadahApi,
  transaksi: transaksiApi,
  dashboard: dashboardApi,
  system: sistemApi,
  notification: notificationApi,
  jadwal: jadwalMenuApi,
  presensi: presensiApi,
  ai: aiApi,
  
  activity: {
    getAll: apiCall(mockActivityGetAll, aktivitasRemote.getAll),
    log(userIdOrName, activity, description) {
      // Find user id by name or default to 1
      const users = getDB(TABLES.USERS);
      const user = users.find(u => u.nama === userIdOrName || u.username === userIdOrName);
      logActivity(user ? user.id : 1, activity, description);
    }
  }
};

export default api;
