import { getDB, saveDB, logActivity, TABLES } from './mockDb';
import authApi from './auth';

export const sistemApi = {
  getBackups() {
    return getDB('atlas_backup'); // keep backing up on custom key
  },
  
  createBackup() {
    const db = getDB('atlas_backup') || [];
    const now = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const dateStr = `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
    const timeStr = now.toTimeString().slice(0, 5);
    
    const currentUser = authApi.getCurrentUser();
    const newBackup = {
      id: Date.now().toString(),
      date: dateStr,
      time: timeStr,
      size: (Math.random() * 5 + 10).toFixed(1) + ' MB',
      type: 'Sistem',
      author: currentUser?.nama || currentUser?.name || 'Administrator'
    };
    
    db.unshift(newBackup);
    saveDB('atlas_backup', db);
    
    logActivity(
      currentUser?.id || 1,
      'Backup Sistem',
      'Backup sistem berhasil dibuat'
    );
    
    return newBackup;
  },
  
  deleteBackup(id) {
    const db = getDB('atlas_backup') || [];
    const filtered = db.filter(b => b.id !== id);
    saveDB('atlas_backup', filtered);
    return true;
  },

  getActivities() {
    return getDB(TABLES.LOG_AKTIVITAS);
  }
};

export default sistemApi;
