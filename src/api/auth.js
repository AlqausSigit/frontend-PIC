import { getDB, saveDB, logActivity, CONFIG_KEY, TABLES } from './mockDb';
import { apiCall } from './bridge';
import { isMockApi } from '@/config/apiMode';
import * as authRemote from './remote/authRemote';

function mockLogin(username, password, role) {
    const users = getDB(TABLES.USERS);
    const students = getDB(TABLES.SISWA);
    
    // Normalize role string from selector
    const normRole = role ? role.toLowerCase() : '';
    
    if (normRole === 'siswa') {
      const student = students.find(s => s.nis === username || s.id === username);
      if (student && (password === username || password === 'password123' || !password)) {
        const config = JSON.parse(localStorage.getItem(CONFIG_KEY)) || {};
        
        const formattedUser = {
          id: student.nis,
          nama: student.name,
          name: student.name, // legacy alias
          username: student.nis,
          role: 'Siswa', // map enum to UI titles
          role_raw: 'siswa', // database raw role
          kelas: student.kelas,
          status: 'Aktif'
        };

        config.currentUser = formattedUser;
        localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
        
        logActivity(student.nis, 'Login Siswa', `${student.name} masuk ke portal siswa`);
        return { success: true, user: formattedUser };
      }
      return { success: false, message: 'NIS Siswa atau password salah' };
    }
    
    const user = users.find(u => u.username === username || (u.email && u.email.toLowerCase() === username.toLowerCase()));
    if (user && (user.password === password || password === 'password123' || !password)) {
      // Validate role if specified
      if (normRole === 'admin' || normRole === 'administrator') {
        if (user.role !== 'admin') {
          return { success: false, message: 'Akun ini bukan akun Administrator' };
        }
      } else if (normRole === 'petugas') {
        if (user.role !== 'petugas') {
          return { success: false, message: 'Akun ini bukan akun Petugas' };
        }
      }

      const config = JSON.parse(localStorage.getItem(CONFIG_KEY)) || {};
      
      // Adapt database user to match UI-expected fields
      const formattedUser = {
        id: user.id,
        nama: user.nama,
        name: user.nama, // legacy alias
        username: user.username,
        email: user.email,
        role: user.role === 'admin' ? 'Administrator' : 'Petugas', // map enum to UI titles
        role_raw: user.role, // database raw role
        status: 'Aktif'
      };

      config.currentUser = formattedUser;
      localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
      
      logActivity(user.id, 'Login', `${user.nama} masuk ke sistem`);
      return { success: true, user: formattedUser };
    }
    return { success: false, message: 'Username/Email atau password salah' };
}

function mockLogout() {
    try {
      const config = JSON.parse(localStorage.getItem(CONFIG_KEY));
      const user = config.currentUser;
      if (user) {
        logActivity(user.id, 'Logout', `${user.name || user.nama} keluar dari sistem`);
      }
      config.currentUser = null;
      localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
    } catch (e) {
      console.error('Error during logout:', e);
    }
    return { success: true };
}

function mockGetCurrentUser() {
    try {
      const config = JSON.parse(localStorage.getItem(CONFIG_KEY));
      return config ? config.currentUser : null;
    } catch (e) {
      return null;
    }
}

function mockRegister(payload) {
  const db = getDB(TABLES.USERS);
  const exists = db.some((u) => u.username === payload.username);
  if (exists) {
    return { success: false, message: 'Username sudah terdaftar' };
  }
  const newUserId = db.length > 0 ? Math.max(...db.map((u) => u.id)) + 1 : 1;
  db.push({
    id: newUserId,
    nama: payload.name || payload.nama,
    username: payload.username,
    password: payload.password || 'password123',
    email: payload.email || `${payload.username}@smkthpati.sch.id`,
    role: 'petugas'
  });
  saveDB(TABLES.USERS, db);
  logActivity(1, 'Registrasi', `Pengguna baru: ${payload.username}`);
  return { success: true, message: 'Registrasi berhasil' };
}

export const authApi = {
  login: apiCall(mockLogin, authRemote.login),
  logout: apiCall(mockLogout, authRemote.logout),
  getCurrentUser() {
    if (isMockApi()) return mockGetCurrentUser();
    return authRemote.getCurrentUser();
  },
  register: apiCall(mockRegister, authRemote.register)
};

export default authApi;
