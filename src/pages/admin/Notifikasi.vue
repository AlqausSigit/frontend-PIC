<script setup>
import { ref, onMounted } from 'vue'
import api from '@/services/api'

const notifications = ref([])

const loadNotifications = async () => {
  notifications.value = await api.notification.getAll()
}

onMounted(() => {
  loadNotifications()
})

const handleClearAll = async () => {
  if (confirm('Apakah Anda yakin ingin menghapus semua notifikasi?')) {
    await api.notification.clearAll()
    await loadNotifications()
  }
}
</script>

<template>
  <div class="notifikasi-view">
    <div class="page-header">
      <h2 class="page-title">NOTIFIKASI</h2>
      <button v-if="notifications.length > 0" @click="handleClearAll" class="btn btn-outline" style="color: var(--danger); border-color: rgba(231, 74, 59, 0.2);">
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none">
          <polyline points="3 6 5 6 21 6"></polyline>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        </svg>
        <span>Bersihkan Semua</span>
      </button>
    </div>

    <!-- Notification Feed Card -->
    <div class="card" style="padding: 24px;">
      <div class="feed-list" style="gap: 16px;">
        <div v-for="notif in notifications" :key="notif.id" class="feed-item" style="padding: 12px 0; align-items: center;">
          <div class="feed-icon" 
               :style="{ 
                 backgroundColor: notif.type === 'warning' ? 'var(--warning-light)' : 'var(--primary-light)', 
                 color: notif.type === 'warning' ? '#d19f1d' : 'var(--primary)',
                 width: '28px',
                 height: '28px'
               }">
            <svg v-if="notif.type === 'warning'" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <svg v-else viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="16" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12.01" y2="8"></line>
            </svg>
          </div>
          <div class="feed-content" style="margin-left: 8px;">
            <div class="feed-title" style="font-size: 0.9rem; font-weight: 600; color: var(--text-h);">{{ notif.message }}</div>
            <div class="feed-desc" style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">{{ notif.time }}</div>
          </div>
        </div>

        <div v-if="notifications.length === 0" style="text-align: center; padding: 40px 0; color: var(--text-muted);">
          <svg viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" stroke-width="1.5" fill="none" style="opacity: 0.4; margin-bottom: 12px;">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
          </svg>
          <div>Tidak ada notifikasi baru saat ini.</div>
        </div>
      </div>
    </div>
  </div>
</template>
