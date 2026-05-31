<script setup>
import { ref, onMounted } from 'vue'
import api from '@/services/api'

const menus = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    loading.value = true
    const res = await api.jadwal.getAll()
    menus.value = res.length > 0 ? res : [
      { id: '1', date: '2026-05-30', menu: 'Nasi Liwet, Ayam Bakar, Lalapan, Apel', kalori: '620 kkal', wasteLimit: '5%' },
      { id: '2', date: '2026-05-31', menu: 'Nasi Kuning, Ayam Goreng Tepung, Capcay, Pisang', kalori: '650 kkal', wasteLimit: '5%' },
      { id: '3', date: '2026-06-01', menu: 'Nasi Putih, Daging Rendang, Tumis Buncis, Jeruk', kalori: '680 kkal', wasteLimit: '5%' }
    ]
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
})

const getDayName = (dateStr) => {
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
  const date = new Date(dateStr)
  return days[date.getDay()]
}

const formatDate = (dateStr) => {
  const date = new Date(dateStr)
  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}
</script>

<template>
  <div class="menu-schedule-view">
    <div class="page-heading-box">
      <h2 class="view-title">📋 Jadwal Menu Gizi Seimbang</h2>
      <p class="view-desc">Daftar menu makanan bergizi seimbang harian untuk mendukung tumbuh kembang optimal.</p>
    </div>

    <div v-if="loading" class="loading-state">
      <span class="spinner"></span>
      <p>Memuat jadwal menu...</p>
    </div>

    <div v-else class="menu-cards-list">
      <div v-for="m in menus" :key="m.id" class="menu-item-row-card">
        <div class="date-side-badge">
          <span class="day-lbl">{{ getDayName(m.date) }}</span>
          <span class="date-lbl">{{ formatDate(m.date) }}</span>
        </div>
        <div class="menu-details-body">
          <h4 class="menu-main-desc">{{ m.menu }}</h4>
          <div class="nutrients-indicators">
            <span class="nut-tag calorie-badge">🔥 {{ m.kalori }}</span>
            <span class="nut-tag limit-badge">♻️ Sisa Maks: {{ m.wasteLimit }}</span>
          </div>
        </div>
      </div>
    </div>

    <p v-if="!loading && menus.length === 0" class="empty-state">Belum ada jadwal menu makan bergizi saat ini.</p>
  </div>
</template>

<style scoped>
.menu-schedule-view {
  max-width: 700px;
  margin: 0 auto;
}

.page-heading-box {
  margin-bottom: 20px;
}

.view-title {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--text-h);
}

.view-desc {
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-top: 4px;
}

.loading-state {
  text-align: center;
  padding: 40px;
  color: var(--text-muted);
}

.spinner {
  width: 24px;
  height: 24px;
  border: 3px solid var(--border);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  display: inline-block;
  margin-bottom: 12px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.menu-cards-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.menu-item-row-card {
  background-color: #ffffff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  box-shadow: var(--shadow-sm);
  display: flex;
  gap: 20px;
  align-items: center;
  border-left: 5px solid var(--primary);
}

@media (max-width: 500px) {
  .menu-item-row-card {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
}

.date-side-badge {
  display: flex;
  flex-direction: column;
  min-width: 140px;
}

.day-lbl {
  font-size: 0.95rem;
  font-weight: 800;
  color: var(--primary);
}

.date-lbl {
  font-size: 0.72rem;
  color: var(--text-muted);
  margin-top: 2px;
}

.menu-details-body {
  flex-grow: 1;
}

.menu-main-desc {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--text-h);
  line-height: 1.5;
}

.nutrients-indicators {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}

.nut-tag {
  font-size: 0.7rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 50px;
}

.calorie-badge {
  background-color: var(--danger-light);
  color: var(--danger);
}

.limit-badge {
  background-color: var(--warning-light);
  color: #c7951a;
}

.empty-state {
  text-align: center;
  color: var(--text-muted);
  padding: 30px;
  font-style: italic;
  font-size: 0.85rem;
}
</style>
