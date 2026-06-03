<script setup>
import { computed, onMounted, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api'

const authStore = useAuthStore()
const summary = ref({ history: [] })

const user = computed(() => authStore.currentUser || {})

onMounted(async () => {
  try {
    const stats = await api.dashboard.getStudentDashboard()
    if (stats && stats.history) {
      summary.value = { history: stats.history }
    }
  } catch (err) {
    console.error('Gagal mengambil riwayat aktivitas:', err)
  }
})
</script>

<template>
  <div class="riwayat-page">
    <h2 class="page-title">Riwayat Aktivitas</h2>
    <p class="sub">Ambil MBG, AI scan, feedback, dan pengembalian wadah</p>

    <div class="timeline">
      <div v-for="(item, i) in summary.history" :key="i" class="timeline-item">
        <div class="dot" :class="item.type"></div>
        <div class="content">
          <strong>{{ item.label }}</strong>
          <span>{{ item.date }} · {{ item.time }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-title { font-size: 1.2rem; font-weight: 800; color: var(--text-h); margin: 0; }
.sub { font-size: 0.8rem; color: var(--text-muted); margin: 4px 0 20px; }
.timeline { display: flex; flex-direction: column; gap: 0; }
.timeline-item {
  display: flex;
  gap: 14px;
  padding: 14px 0;
  border-bottom: 1px solid var(--border);
}
.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  margin-top: 4px;
  background: var(--primary);
  flex-shrink: 0;
}
.dot.ai { background: #ff8811; }
.dot.feedback { background: #f4d06f; }
.dot.kembali { background: #9dd9d2; }
.content { display: flex; flex-direction: column; gap: 2px; }
.content strong { font-size: 0.85rem; color: var(--text-h); }
.content span { font-size: 0.72rem; color: var(--text-muted); }
</style>
