export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api',
  TIMEOUT: 10000,
  ENDPOINTS: {
    LOGIN: '/login',
    LOGOUT: '/logout',
    REGISTER: '/register',
    USERS: '/users',
    SISWA: '/siswa',
    KELAS: '/kelas',
    WADAH: '/box',
    TRANSAKSI: '/transaksi',
    AI_DETECT: '/ai-detect',
    DASHBOARD: '/dashboard',
    SISTEM: '/sistem',
    NOTIFICATION: '/notification',
    JADWAL: '/jadwal-menu',
    PRESENSI: '/presensi'
  }
};

export default API_CONFIG;
