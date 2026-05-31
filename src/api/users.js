import { getDB, saveDB, logActivity, TABLES } from './mockDb';
import { apiCall } from './bridge';
import * as usersRemote from './remote/usersRemote';

function mockSiswaGetAll() {
  return getDB(TABLES.SISWA);
}

const siswaApi = {
  getAll: apiCall(mockSiswaGetAll, usersRemote.getSiswaAll),
  getById(id) {
    return getDB(TABLES.SISWA).find(s => s.id === id);
  },
  create(data) {
      const db = getDB(TABLES.SISWA);
      const newSiswa = {
        id: Date.now().toString(),
        status: 'Belum Mengambil',
        wadah: '',
        ...data
      };
      db.unshift(newSiswa);
      saveDB(TABLES.SISWA, db);
      
      // Update student count in Class DB (which uses jumlah_siswa column)
      const classes = getDB(TABLES.KELAS);
      const classObj = classes.find(c => c.nama_kelas === data.kelas || c.name === data.kelas);
      if (classObj) {
        classObj.jumlah_siswa = (classObj.jumlah_siswa || 0) + 1;
        saveDB(TABLES.KELAS, classes);
      }
      
      logActivity(1, 'Tambah Siswa', `Menambahkan siswa baru: ${data.name}`);
      return newSiswa;
  },
  update(id, data) {
      const db = getDB(TABLES.SISWA);
      const index = db.findIndex(s => s.id === id);
      if (index !== -1) {
        const oldClass = db[index].kelas;
        db[index] = { ...db[index], ...data };
        saveDB(TABLES.SISWA, db);
        
        // Adjust class counts if class changed
        if (oldClass !== data.kelas) {
          const classes = getDB(TABLES.KELAS);
          const oldClassObj = classes.find(c => c.nama_kelas === oldClass || c.name === oldClass);
          if (oldClassObj) oldClassObj.jumlah_siswa = Math.max(0, (oldClassObj.jumlah_siswa || 0) - 1);
          const newClassObj = classes.find(c => c.nama_kelas === data.kelas || c.name === data.kelas);
          if (newClassObj) newClassObj.jumlah_siswa = (newClassObj.jumlah_siswa || 0) + 1;
          saveDB(TABLES.KELAS, classes);
        }
        
        logActivity(1, 'Edit Siswa', `Mengubah data siswa: ${db[index].name}`);
        return db[index];
      }
      return null;
  },
  delete(id) {
      const db = getDB(TABLES.SISWA);
      const student = db.find(s => s.id === id);
      if (student) {
        const filtered = db.filter(s => s.id !== id);
        saveDB(TABLES.SISWA, filtered);
        
        // Update class count
        const classes = getDB(TABLES.KELAS);
        const classObj = classes.find(c => c.nama_kelas === student.kelas || c.name === student.kelas);
        if (classObj) {
          classObj.jumlah_siswa = Math.max(0, (classObj.jumlah_siswa || 0) - 1);
          saveDB(TABLES.KELAS, classes);
        }
        
        logActivity(1, 'Hapus Siswa', `Menghapus siswa: ${student.name}`);
        return true;
      }
      return false;
  }
};

function mockPenggunaGetAll() {
      const list = getDB(TABLES.USERS);
      // Map columns from MySQL users table to match frontend expectations
      return list.map(u => ({
        id: u.id,
        nama: u.nama,
        name: u.nama, // legacy alias
        username: u.username,
        password: u.password,
        role: u.role === 'admin' ? 'Administrator' : 'Petugas', // map to UI title
        role_raw: u.role, // database raw role
        email: u.email || (u.username + '@smkthpati.sch.id'),
        status: 'Aktif' // default status
      }));
}

function mockPenggunaCreate(data) {
      const db = getDB(TABLES.USERS);
      const newUserId = db.length > 0 ? Math.max(...db.map(u => u.id)) + 1 : 1;
      
      const newPengguna = {
        id: newUserId,
        nama: data.name || data.nama || 'Pengguna Baru',
        username: data.username,
        password: data.password || 'password123',
        email: data.email || (data.username + '@smkthpati.sch.id'),
        role: data.role === 'Administrator' || data.role === 'admin' ? 'admin' : 'petugas' // map from UI select value
      };
      
      db.push(newPengguna);
      saveDB(TABLES.USERS, db);
      logActivity(1, 'Tambah Pengguna', `Menambahkan pengguna: ${newPengguna.nama} (${newPengguna.role})`);
      
      // Return UI formatted object
      return {
        id: newPengguna.id,
        nama: newPengguna.nama,
        name: newPengguna.nama,
        username: newPengguna.username,
        email: newPengguna.email,
        role: data.role || 'Petugas',
        status: 'Aktif'
      };
}

function mockPenggunaUpdate(id, data) {
      const db = getDB(TABLES.USERS);
      const index = db.findIndex(p => p.id === Number(id) || p.id === id);
      if (index !== -1) {
        db[index].nama = data.name || data.nama || db[index].nama;
        db[index].username = data.username || db[index].username;
        db[index].email = data.email || db[index].email;
        if (data.password) db[index].password = data.password;
        if (data.role) {
          db[index].role = data.role === 'Administrator' || data.role === 'admin' ? 'admin' : 'petugas';
        }
        
        saveDB(TABLES.USERS, db);
        logActivity(1, 'Edit Pengguna', `Mengubah data pengguna: ${db[index].nama}`);
        
        return {
          id: db[index].id,
          nama: db[index].nama,
          name: db[index].nama,
          username: db[index].username,
          email: db[index].email,
          role: db[index].role === 'admin' ? 'Administrator' : 'Petugas',
          status: 'Aktif'
        };
      }
      return null;
}

function mockPenggunaDelete(id) {
      const db = getDB(TABLES.USERS);
      const idx = db.findIndex(p => p.id === Number(id) || p.id === id);
      if (idx !== -1) {
        const name = db[idx].nama;
        db.splice(idx, 1);
        saveDB(TABLES.USERS, db);
        logActivity(1, 'Hapus Pengguna', `Menghapus pengguna: ${name}`);
        return true;
      }
      return false;
}

const penggunaApi = {
  getAll: apiCall(mockPenggunaGetAll, usersRemote.getPenggunaAll),
  create: apiCall(mockPenggunaCreate, usersRemote.createPengguna),
  update: apiCall(mockPenggunaUpdate, usersRemote.updatePengguna),
  delete: apiCall(mockPenggunaDelete, usersRemote.deletePengguna)
};

export const usersApi = {
  siswa: siswaApi,
  pengguna: penggunaApi
};

export default usersApi;
