<script setup>
import { ref, onMounted } from 'vue'
import api from '@/services/api'

const backups = ref([])
const isCreating = ref(false)

const loadData = () => {
  backups.value = api.system.getBackups()
}

onMounted(() => {
  loadData()
})

const handleCreateBackup = () => {
  isCreating.value = true
  setTimeout(() => {
    api.system.createBackup()
    loadData()
    isCreating.value = false
  }, 1500)
}

const handleDelete = (id) => {
  if (confirm('Apakah Anda yakin ingin menghapus backup ini?')) {
    api.system.deleteBackup(id)
    loadData()
  }
}
</script>

<template>
  <div class="backup-view">
    <div class="page-header">
      <h2 class="page-title">BACKUP SISTEM</h2>
    </div>

    <div class="dashboard-row-two">
      <!-- Backup Status Card -->
      <div class="card" style="text-align: center; padding: 32px;">
        <div style="margin-bottom: 16px;">
          <div style="
            width: 80px; height: 80px; border-radius: 50%;
            background: var(--primary-light); color: var(--primary);
            display: flex; align-items: center; justify-content: center;
            margin: 0 auto 16px;
          ">
            <svg viewBox="0 0 24 24" width="40" height="40" stroke="currentColor" stroke-width="1.5" fill="none">
              <path d="M21.2 15c.9-1.2 1.3-2.6 1-4.1-.4-2.3-2.3-4.2-4.6-4.6-1.5-.3-2.9.1-4.1 1-.8-.8-1.9-1.3-3.1-1.3-2.4 0-4.4 1.8-4.7 4.1C2.3 10.9.8 13 1 15.5c.2 2.2 2 3.9 4.2 4H18c2.4 0 4.6-1.8 4.7-4.2-.1-.1-.1-.2-.2-.3z"></path>
            </svg>
          </div>

          <h3 style="font-size: 1.1rem; font-weight: 700; color: var(--text-h); margin-bottom: 8px;">Backup Sekarang</h3>
          <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 24px;">
            Buat salinan cadangan data sistem ATLAS secara manual. Backup akan tersimpan dan dapat diunduh kapan saja.
          </p>

          <!-- Last Backup info -->
          <div v-if="backups.length > 0" style="
            background: var(--bg); border: 1px solid var(--border);
            border-radius: var(--radius-sm); padding: 12px 16px;
            font-size: 0.8rem; margin-bottom: 24px; text-align: left;
          ">
            <div style="font-weight: 600; color: var(--text-h); margin-bottom: 4px;">Backup Terakhir</div>
            <div style="color: var(--text-muted);">{{ backups[0].date }} {{ backups[0].time }} &mdash; <strong>{{ backups[0].size }}</strong></div>
          </div>
        </div>

        <button @click="handleCreateBackup" class="btn btn-primary" :disabled="isCreating" style="width: 100%; padding: 12px; font-size: 0.95rem; position: relative;">
          <span v-if="isCreating" style="display: flex; align-items: center; justify-content: center; gap: 10px;">
            <span class="spinner"></span>
            <span>Membuat Backup...</span>
          </span>
          <span v-else style="display: flex; align-items: center; justify-content: center; gap: 8px;">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none">
              <path d="M21.2 15c.9-1.2 1.3-2.6 1-4.1-.4-2.3-2.3-4.2-4.6-4.6-1.5-.3-2.9.1-4.1 1-.8-.8-1.9-1.3-3.1-1.3-2.4 0-4.4 1.8-4.7 4.1C2.3 10.9.8 13 1 15.5c.2 2.2 2 3.9 4.2 4H18c2.4 0 4.6-1.8 4.7-4.2-.1-.1-.1-.2-.2-.3z"></path>
            </svg>
            Backup Sekarang
          </span>
        </button>
      </div>

      <!-- Riwayat Backup Table -->
      <div class="card" style="padding: 0; overflow: hidden;">
        <div style="padding: 16px 20px; border-bottom: 1px solid var(--border);">
          <div class="card-title" style="margin-bottom: 0;">Riwayat Backup</div>
        </div>
        <div class="table-responsive">
          <table class="table">
            <thead>
              <tr>
                <th>No</th>
                <th>Tanggal</th>
                <th>Waktu</th>
                <th>Ukuran</th>
                <th>Oleh</th>
                <th style="text-align: center; width: 80px;">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in backups" :key="item.id">
                <td>{{ index + 1 }}</td>
                <td style="font-weight: 500; color: var(--text-h);">{{ item.date }}</td>
                <td>{{ item.time }}</td>
                <td>
                  <span class="badge badge-info">{{ item.size }}</span>
                </td>
                <td>{{ item.author }}</td>
                <td style="text-align: center;">
                  <button @click="handleDelete(item.id)" class="btn btn-sm" style="padding: 4px; border: none; background: none; color: var(--danger); cursor: pointer;">
                    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none">
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                      <line x1="10" y1="11" x2="10" y2="17"></line>
                      <line x1="14" y1="11" x2="14" y2="17"></line>
                    </svg>
                  </button>
                </td>
              </tr>
              <tr v-if="backups.length === 0">
                <td colspan="6" style="text-align: center; color: var(--text-muted); padding: 24px;">Belum ada backup yang tersimpan.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255,255,255,0.3);
  border-radius: 50%;
  border-top-color: #ffffff;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
