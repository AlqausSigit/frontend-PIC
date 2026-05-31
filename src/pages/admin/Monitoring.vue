<script setup>
import { ref, onMounted } from 'vue'
import api from '@/services/api'

const stats = ref({
  totalSiswa: 1240,
  sudahMengambil: 856,
  belumMengambil: 384,
  rantangKembali: 720,
  chartRingkasan: {
    sudahMengambilPercent: 69,
    belumMengambilPercent: 31
  },
  chartGizi: []
})

const loadData = async () => {
  stats.value = await api.dashboard.getOverview()
}

onMounted(() => {
  loadData()
})
</script>

<template>
  <div class="monitoring-view">
    <div class="page-header">
      <h2 class="page-title">MONITORING TRANSAKSI</h2>
    </div>

    <!-- Small Cards row -->
    <div class="dashboard-grid" style="margin-bottom: 24px;">
      <div class="stat-card stat-card-blue">
        <div>
          <div class="stat-label">Sudah Mengambil</div>
          <div class="stat-value" style="color: var(--primary);">{{ stats.sudahMengambil }}</div>
          <div class="stat-subtext">Siswa terlayani</div>
        </div>
        <div class="stat-icon" style="background-color: var(--primary-light); color: var(--primary);">
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2.5" fill="none">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
        </div>
      </div>

      <div class="stat-card stat-card-orange">
        <div>
          <div class="stat-label">Belum Mengambil</div>
          <div class="stat-value" style="color: var(--warning);">{{ stats.belumMengambil }}</div>
          <div class="stat-subtext">Siswa antre</div>
        </div>
        <div class="stat-icon" style="background-color: rgba(255,255,255,0.2); color: #FFF8F0;">
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
        </div>
      </div>

      <div class="stat-card stat-card-green">
        <div>
          <div class="stat-label">Rantang Dikembalikan</div>
          <div class="stat-value" style="color: var(--success);">{{ stats.rantangKembali }}</div>
          <div class="stat-subtext">Wadah kembali</div>
        </div>
        <div class="stat-icon" style="background-color: var(--success-light); color: var(--success);">
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2.5" fill="none">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
      </div>

      <div class="stat-card stat-card-purple">
        <div>
          <div class="stat-label">Belum Dikembalikan</div>
          <div class="stat-value" style="color: var(--primary);">136</div>
          <div class="stat-subtext">Wadah di luar</div>
        </div>
        <div class="stat-icon" style="background-color: rgba(255,255,255,0.15); color: #FFF8F0;">
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="9" y1="3" x2="9" y2="21"></line>
          </svg>
        </div>
      </div>
    </div>

    <!-- Main Monitoring Layout -->
    <div class="dashboard-row-two">
      <!-- Status Pengambilan per Kelas -->
      <div class="card">
        <div class="card-title">Status Pengambilan Per Kelas</div>
        <div class="monitoring-list">
          <div v-for="c in stats.chartGizi" :key="c.kelas" class="monitoring-item">
            <div class="monitoring-item-info">
              <span class="class-badge">{{ c.kelas }}</span>
              <span class="class-text">Total Siswa: <strong>{{ c.total }}</strong></span>
              <span class="class-progress-label">{{ c.sudah }} Sudah</span>
            </div>
            
            <div class="progress-container">
              <!-- Custom Elegant Progress Bar -->
              <div class="progress-bar-bg">
                <div class="progress-bar-fill" :style="{ width: Math.round((c.sudah/c.total)*100) + '%' }"></div>
              </div>
              <span class="progress-percent">{{ Math.round((c.sudah/c.total)*100) }}%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Keseluruhan Ring -->
      <div class="card" style="display: flex; flex-direction: column; align-items: center; justify-content: center;">
        <div class="card-title" style="align-self: flex-start; width: 100%;">Persentase Keseluruhan</div>
        
        <div style="position: relative; width: 200px; height: 200px; margin: 20px 0;">
          <svg viewBox="0 0 36 36" class="donut-svg" style="width: 100%; height: 100%;">
            <circle cx="18" cy="18" r="15.915" fill="none" stroke="var(--border)" stroke-width="3"></circle>
            <circle cx="18" cy="18" r="15.915" fill="none" stroke="var(--success)" stroke-width="3" 
                    stroke-dasharray="69 31" stroke-dashoffset="25"></circle>
          </svg>
          <div class="center-label">
            <div class="center-num">69%</div>
            <div class="center-sub">Sudah Mengambil</div>
          </div>
        </div>

        <div style="width: 100%; display: flex; flex-direction: column; gap: 10px; margin-top: 10px;">
          <div style="display: flex; justify-content: space-between; font-size: 0.85rem;">
            <span style="display: flex; align-items: center; gap: 8px;">
              <span style="display: inline-block; width: 12px; height: 12px; background-color: var(--success); border-radius: 50%;"></span>
              <span>Sudah Mengambil</span>
            </span>
            <strong>856 Siswa (69%)</strong>
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 0.85rem;">
            <span style="display: flex; align-items: center; gap: 8px;">
              <span style="display: inline-block; width: 12px; height: 12px; background-color: var(--border); border-radius: 50%;"></span>
              <span>Belum Mengambil</span>
            </span>
            <strong>384 Siswa (31%)</strong>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.monitoring-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.monitoring-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-bottom: 1px solid var(--border);
  padding-bottom: 12px;
}

.monitoring-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.monitoring-item-info {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.8rem;
}

.class-badge {
  background-color: var(--primary-light);
  color: var(--primary);
  font-weight: 700;
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  font-size: 0.85rem;
}

.class-text {
  color: var(--text-muted);
}

.class-progress-label {
  margin-left: auto;
  font-weight: 500;
  color: var(--text-h);
}

.progress-container {
  display: flex;
  align-items: center;
  gap: 12px;
}

.progress-bar-bg {
  flex-grow: 1;
  height: 8px;
  background-color: rgba(57, 47, 90, 0.08);
  border-radius: 4px;
  overflow: hidden;
}

.progress-bar-fill {
  height: 100%;
  background-color: var(--primary);
  border-radius: 4px;
  transition: width 0.6s ease;
}

.progress-percent {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-h);
  min-width: 35px;
  text-align: right;
}

.donut-svg {
  transform: rotate(-90deg);
}

.center-label {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.center-num {
  font-size: 2.2rem;
  font-weight: 800;
  color: var(--text-h);
  line-height: 1;
}

.center-sub {
  font-size: 0.7rem;
  color: var(--text-muted);
  font-weight: 600;
  margin-top: 4px;
}
</style>
