<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import apexchart from 'vue3-apexcharts'
import api from '@/services/api'
import { useAuthStore } from '@/stores/auth'
import SkeletonBlock from '@/components/ui/SkeletonBlock.vue'

const props = defineProps({
  animatedStats: { type: Object, default: () => ({}) },
  loading: { type: Boolean, default: false }
})

const emit = defineEmits(['open-qr', 'open-pengambilan', 'open-pengembalian'])

const router = useRouter()
const authStore = useAuthStore()

const isAdmin = computed(() => authStore.currentUser?.role_raw === 'admin')
const isPetugas = computed(() => authStore.currentUser?.role_raw === 'petugas')

const smart = ref({})
const weekly = ref({ labels: [], distribusi: [], pengembalian: [], foodWaste: [], aktivitasSiswa: [] })
const liveClasses = ref([])
const heatmap = ref([])
const aiStats = ref(null)
const systemHealth = ref(null)
const warnings = ref([])

const loadPanels = async () => {
  try {
    smart.value = await api.dashboard.getSmartToday()
    weekly.value = api.dashboard.getWeeklyTrends()
    liveClasses.value = api.dashboard.getLiveClassStatus()
    heatmap.value = api.dashboard.getFoodWasteHeatmap()
    aiStats.value = api.dashboard.getAiAnalytics()
    systemHealth.value = api.dashboard.getSystemHealth()
    warnings.value = await api.dashboard.getOperationalWarnings()
  } catch (e) {
    console.error('[SmartDashboardPanels]', e)
  }
}

onMounted(loadPanels)

defineExpose({ refresh: loadPanels })

const weeklySeries = computed(() => [
  { name: 'Distribusi', data: weekly.value.distribusi },
  { name: 'Pengembalian', data: weekly.value.pengembalian },
  { name: 'Food Waste %', data: weekly.value.foodWaste }
])

const weeklyOptions = computed(() => {
  const isDark = document.body.classList.contains('dark-theme')
  return {
    chart: { type: 'area', toolbar: { show: false }, fontFamily: 'Inter, sans-serif' },
    stroke: { curve: 'smooth', width: 2 },
    colors: ['#9DD9D2', '#392F5A', '#FF8811'],
    fill: {
      type: 'gradient',
      gradient: { opacityFrom: 0.35, opacityTo: 0.05 }
    },
    xaxis: {
      categories: weekly.value.labels,
      labels: { style: { colors: isDark ? '#ebdcd0' : '#392F5A' } }
    },
    yaxis: { labels: { style: { colors: isDark ? '#9c94b5' : '#7f7895' } } },
    legend: { labels: { colors: isDark ? '#ebdcd0' : '#392F5A' } },
    grid: { borderColor: isDark ? '#2d264a' : '#f1f3f9' },
    tooltip: { theme: isDark ? 'dark' : 'light' }
  }
})

const statVal = (key, fallback) => {
  const v = props.animatedStats[key]
  return v !== undefined ? v : fallback
}
</script>

<template>
  <div class="smart-panels">
    <div v-for="w in warnings" :key="w.message" class="warn-banner" :class="w.type">
      {{ w.message }}
    </div>

    <!-- Ringkasan hari ini -->
    <div class="section-title">📊 Ringkasan Hari Ini</div>
    <div v-if="loading" class="grid-6">
      <SkeletonBlock v-for="n in 6" :key="n" height="88px" />
    </div>
    <div v-else class="grid-6">
      <div class="mini-stat">
        <span class="lbl">Distribusi</span>
        <strong>{{ statVal('distribusi', smart.distribusiHariIni)?.toLocaleString() }}</strong>
      </div>
      <div class="mini-stat">
        <span class="lbl">Kalori tersalurkan</span>
        <strong>{{ statVal('kalori', smart.kaloriTersalurkan)?.toLocaleString() }}</strong>
      </div>
      <div class="mini-stat">
        <span class="lbl">Food waste</span>
        <strong>{{ smart.foodWastePercent }}%</strong>
      </div>
      <div class="mini-stat">
        <span class="lbl">Box dipakai</span>
        <strong>{{ smart.boxDipakai }}</strong>
      </div>
      <div class="mini-stat">
        <span class="lbl">Kelas belum ambil</span>
        <strong>{{ smart.kelasBelumAmbil }}</strong>
      </div>
      <div class="mini-stat">
        <span class="lbl">% pengembalian</span>
        <strong>{{ smart.persentasePengembalian }}%</strong>
      </div>
    </div>

    <!-- Quick action petugas (besar) -->
    <div v-if="isPetugas || isAdmin" class="quick-grid">
      <button type="button" class="qa-btn" @click="emit('open-pengambilan')">🍱 Ambil MBG</button>
      <button type="button" class="qa-btn" @click="emit('open-pengembalian')">♻️ Kembalikan Box</button>
      <button type="button" class="qa-btn qa-danger" @click="emit('open-qr')">📷 Scan QR</button>
      <button type="button" class="qa-btn" @click="router.push('/monitoring')">📡 Monitoring</button>
      <button type="button" class="qa-btn" @click="router.push('/ai-asisten')">🧠 Upload AI</button>
      <button type="button" class="qa-btn" @click="router.push('/pengambilan')">🔍 Cari Transaksi</button>
    </div>

    <div class="dashboard-row-two">
      <div class="card">
        <div class="card-title">📈 Tren Mingguan</div>
        <apexchart type="area" height="260" :options="weeklyOptions" :series="weeklySeries" />
      </div>

      <div class="card">
        <div class="card-title">📡 Live Status Kelas</div>
        <div class="live-table-wrap">
          <table class="table live-table">
            <thead>
              <tr>
                <th>Kelas</th>
                <th>Progress</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in liveClasses" :key="row.kelas">
                <td>{{ row.kelas }}</td>
                <td>
                  <div class="prog-bar">
                    <div class="prog-fill" :style="{ width: row.percent + '%' }"></div>
                  </div>
                  <small>{{ row.taken }}/{{ row.total }}</small>
                </td>
                <td><span class="status-pill" :class="row.status">{{ row.label }}</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="dashboard-row-two">
      <div class="card">
        <div class="card-title">🔥 Heatmap Food Waste</div>
        <div class="heatmap-list">
          <div v-for="h in heatmap" :key="h.kelas" class="heat-row">
            <span class="heat-kelas">{{ h.kelas }}</span>
            <div class="heat-bar-wrap">
              <div
                class="heat-bar"
                :style="{ width: h.wastePercent + '%' }"
                :class="{ high: h.wastePercent > 18 }"
              ></div>
            </div>
            <span class="heat-val">{{ h.wastePercent }}%</span>
            <span class="heat-menu">Sisa: {{ h.sisaMenu }}</span>
          </div>
        </div>
      </div>

      <div class="card" v-if="isAdmin && aiStats">
        <div class="card-title">🧠 AI Analytics</div>
        <div class="ai-grid">
          <div><span>Total scan</span><strong>{{ aiStats.totalScan }}</strong></div>
          <div><span>Nutrition score</span><strong>{{ aiStats.avgNutritionScore }}%</strong></div>
          <div><span>Waste score</span><strong>{{ aiStats.avgWasteScore }}%</strong></div>
          <div><span>Menu favorit</span><strong class="small">{{ aiStats.menuFavorit }}</strong></div>
        </div>
        <ul class="insight-list">
          <li v-for="(ins, i) in aiStats.insights" :key="i">{{ ins }}</li>
        </ul>
      </div>

      <div class="card" v-else-if="isPetugas">
        <div class="card-title">⚡ Tips Operasional</div>
        <ul class="insight-list">
          <li>Gunakan Scan QR untuk transaksi lebih cepat.</li>
          <li>Prioritaskan kelas dengan status belum ambil.</li>
          <li>Cek monitoring jika box terlambat kembali.</li>
        </ul>
      </div>
    </div>

    <div v-if="isAdmin && systemHealth" class="card system-health">
      <div class="card-title">🛡️ System Health</div>
      <div class="health-grid">
        <div><span>Database</span><strong class="ok">{{ systemHealth.databaseStatus }}</strong></div>
        <div><span>API hari ini</span><strong>{{ systemHealth.apiRequestsToday.toLocaleString() }}</strong></div>
        <div><span>Backup</span><strong>{{ systemHealth.lastBackup }}</strong></div>
        <div><span>Storage</span><strong>{{ systemHealth.storageUsagePercent }}%</strong></div>
      </div>
      <p class="health-last">{{ systemHealth.lastActivity }}</p>
    </div>
  </div>
</template>

<style scoped>
.smart-panels { margin-bottom: 24px; }
.section-title { font-weight: 700; font-size: 0.9rem; margin: 8px 0 12px; color: var(--text-h); }
.grid-6 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
  margin-bottom: 20px;
}
.mini-stat {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 12px;
  box-shadow: var(--shadow-sm);
}
.mini-stat .lbl { font-size: 0.68rem; color: var(--text-muted); display: block; }
.mini-stat strong { font-size: 1.1rem; color: var(--text-h); }
.warn-banner {
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  font-size: 0.78rem;
  margin-bottom: 10px;
  border-left: 4px solid var(--warning);
  background: var(--warning-light);
}
.warn-banner.danger { border-color: var(--danger); background: var(--danger-light); }
.warn-banner.info { border-color: var(--primary); background: var(--primary-light); }
.quick-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 10px;
  margin-bottom: 20px;
}
.qa-btn {
  padding: 14px 10px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--bg-card);
  font-weight: 700;
  font-size: 0.78rem;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.qa-btn:hover { transform: translateY(-2px); box-shadow: var(--shadow); }
.qa-btn.qa-danger { border-color: var(--danger); background: var(--danger-light); }
.live-table-wrap { max-height: 260px; overflow-y: auto; }
.live-table small { color: var(--text-muted); font-size: 0.68rem; }
.prog-bar {
  height: 6px;
  background: var(--border);
  border-radius: 99px;
  overflow: hidden;
  margin-bottom: 4px;
}
.prog-fill { height: 100%; background: linear-gradient(90deg, #9dd9d2, #392f5a); }
.status-pill { font-size: 0.72rem; font-weight: 600; }
.heatmap-list { display: flex; flex-direction: column; gap: 10px; }
.heat-row {
  display: grid;
  grid-template-columns: 100px 1fr 40px 80px;
  gap: 8px;
  align-items: center;
  font-size: 0.75rem;
}
.heat-bar-wrap { height: 8px; background: var(--border); border-radius: 99px; overflow: hidden; }
.heat-bar { height: 100%; background: #f4d06f; border-radius: 99px; }
.heat-bar.high { background: #ff8811; }
.heat-val { font-weight: 700; }
.heat-menu { color: var(--text-muted); font-size: 0.68rem; }
.ai-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 12px;
}
.ai-grid span { display: block; font-size: 0.68rem; color: var(--text-muted); }
.ai-grid strong { font-size: 1rem; }
.ai-grid .small { font-size: 0.75rem; }
.insight-list { margin: 0; padding-left: 18px; font-size: 0.78rem; color: var(--text-muted); }
.insight-list li { margin-bottom: 6px; }
.health-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
}
.health-grid span { font-size: 0.68rem; color: var(--text-muted); display: block; }
.health-last { margin: 12px 0 0; font-size: 0.75rem; color: var(--text-muted); }
.ok { color: #2d8a6e; }
@media (max-width: 768px) {
  .heat-row { grid-template-columns: 1fr; }
  .heat-menu { grid-column: 1; }
}
</style>
