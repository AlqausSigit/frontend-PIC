<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useToast } from '@/plugins/toast'
import api from '@/services/api'

const authStore = useAuthStore()
const toast = useToast()

const user = computed(() => {
  return authStore.currentUser || { name: 'Siswa', kelas: 'XI TJKT 1' }
})

const todayMenu = ref(null)

// Realtime clock state
const currentTime = ref('')
const currentDate = ref('')
let clockInterval = null

const updateClock = () => {
  const now = new Date()
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  const seconds = String(now.getSeconds()).padStart(2, '0')
  currentTime.value = `${hours}:${minutes}:${seconds}`

  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
  const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
  currentDate.value = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`
}

// Animated counter state
const displayStats = ref({ totalAmbil: 0, kaloriMinggu: 0, healthScore: 0 })
const rawStats = ref({ totalAmbil: 0, kaloriMinggu: 0, healthScore: 0 })

const animateCounter = (key, target, duration = 1200) => {
  const start = 0
  const increment = target / (duration / 16)
  let current = start
  const timer = setInterval(() => {
    current += increment
    if (current >= target) {
      displayStats.value[key] = target
      clearInterval(timer)
    } else {
      displayStats.value[key] = Math.floor(current)
    }
  }, 16)
}

// Nutrition progress data
const nutritionData = ref([
  { label: 'Karbohidrat', value: 78, target: 100, unit: 'g', color: '#F4D06F', icon: '🍚' },
  { label: 'Protein', value: 62, target: 100, unit: 'g', color: '#9DD9D2', icon: '🥩' },
  { label: 'Lemak', value: 45, target: 100, unit: 'g', color: '#FF8811', icon: '🥑' },
  { label: 'Serat', value: 55, target: 100, unit: 'g', color: '#392F5A', icon: '🥦' },
])

// Gamification badges
const achievements = ref([
  {
    id: 1,
    icon: '🏆',
    title: 'Piring Selalu Bersih',
    desc: 'Tidak ada sisa makanan 7 hari berturut-turut',
    earned: true,
    color: '#F4D06F',
    bg: 'rgba(244, 208, 111, 0.15)'
  },
  {
    id: 2,
    icon: '⏰',
    title: 'Rantang Disiplin',
    desc: 'Mengembalikan wadah tepat waktu 10x berturut-turut',
    earned: true,
    color: '#9DD9D2',
    bg: 'rgba(157, 217, 210, 0.15)'
  },
  {
    id: 3,
    icon: '💬',
    title: 'Rajin Umpan Balik',
    desc: 'Memberikan feedback 5 hari berturut-turut',
    earned: false,
    color: '#FF8811',
    bg: 'rgba(255, 136, 17, 0.1)'
  },
  {
    id: 4,
    icon: '🌟',
    title: 'Siswa Teladan Gizi',
    desc: 'Health Score di atas 90% selama 2 minggu',
    earned: true,
    color: '#392F5A',
    bg: 'rgba(57, 47, 90, 0.12)'
  },
])

// Smart AI recommendation
const nutritionTip = computed(() => {
  const protein = nutritionData.value.find(n => n.label === 'Protein')
  const serat = nutritionData.value.find(n => n.label === 'Serat')
  if (protein && protein.value < 60) {
    return '💡 Asupan protein kamu minggu ini masih rendah. Coba habiskan lauk ayam atau ikan sepenuhnya ya!'
  } else if (serat && serat.value < 50) {
    return '💡 Konsumsi sayur kamu minggu ini kurang. Pastikan habiskan sayuran di piringmu agar serat terpenuhi!'
  }
  return '💡 Asupan nutrisi minggu ini bagus! Protein intake meningkat 12% dibanding minggu lalu. Pertahankan! 💪'
})

onMounted(async () => {
  updateClock()
  clockInterval = setInterval(updateClock, 1000)

  try {
    const stats = await api.dashboard.getStudentDashboard()
    if (stats) {
      rawStats.value.totalAmbil = stats.totalAmbil
      rawStats.value.kaloriMinggu = stats.kaloriMinggu
      rawStats.value.healthScore = stats.healthScore

      if (stats.todayNutrition) {
        const nutKarbo = nutritionData.value.find(n => n.label === 'Karbohidrat')
        if (nutKarbo) nutKarbo.value = stats.todayNutrition.karbohidrat
        const nutProtein = nutritionData.value.find(n => n.label === 'Protein')
        if (nutProtein) nutProtein.value = stats.todayNutrition.protein
        const nutLemak = nutritionData.value.find(n => n.label === 'Lemak')
        if (nutLemak) nutLemak.value = stats.todayNutrition.lemak
        const nutSerat = nutritionData.value.find(n => n.label === 'Serat')
        if (nutSerat) nutSerat.value = stats.todayNutrition.serat
      }

      if (stats.menuHariIni) {
        todayMenu.value = stats.menuHariIni
      }
    }
  } catch (err) {
    console.error('Gagal memuat statistik siswa:', err)
  }

  if (!todayMenu.value) {
    try {
      const menu = await api.jadwal.getHariIni?.()
      if (menu) {
        todayMenu.value = menu
      } else {
        const menus = await api.jadwal.getAll()
        todayMenu.value = menus.length > 0 ? menus[0] : { menu: 'Nasi Liwet, Ayam Bakar, Lalapan, Apel', kalori: '620 kkal' }
      }
    } catch (err) {
      todayMenu.value = { menu: 'Nasi Liwet, Ayam Bakar, Lalapan, Apel', kalori: '620 kkal' }
    }
  }

  // Run animated counters on mount
  setTimeout(() => {
    animateCounter('totalAmbil', rawStats.value.totalAmbil, 1000)
    animateCounter('kaloriMinggu', rawStats.value.kaloriMinggu, 1400)
    animateCounter('healthScore', rawStats.value.healthScore, 1200)
  }, 300)
})

onUnmounted(() => {
  if (clockInterval) clearInterval(clockInterval)
})
</script>

<template>
  <div class="siswa-dashboard-container">

    <!-- Welcome Hero Card with Live Clock -->
    <div class="welcome-hero-card">
      <div class="hero-glow-bubble"></div>
      <div class="hero-content">
        <div class="hero-top-row">
          <div>
            <span class="hero-tag">Portal Siswa • ATLAS System</span>
            <h2 class="hero-title">Selamat Datang, {{ user.name || user.nama || 'Siswa' }}! 👋</h2>
            <p class="hero-subtitle">{{ user.kelas || 'XI TJKT' }} &nbsp;·&nbsp; Pastikan MBG kamu diambil dan wadah dikembalikan ya! 🍱</p>
          </div>
          <!-- Real-time Clock -->
          <div class="live-clock-box">
            <div class="clock-time">{{ currentTime }}</div>
            <div class="clock-date">{{ currentDate }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Animated Stats Bar -->
    <div class="quick-stats-grid">
      <div class="stat-badge-card">
        <span class="badge-icon">🎒</span>
        <div class="badge-info">
          <span class="badge-lbl">Total Diambil</span>
          <span class="badge-val">{{ displayStats.totalAmbil }} <small>Kali</small></span>
        </div>
      </div>
      <div class="stat-badge-card">
        <span class="badge-icon">🔥</span>
        <div class="badge-info">
          <span class="badge-lbl">Kalori Minggu Ini</span>
          <span class="badge-val">{{ displayStats.kaloriMinggu.toLocaleString() }} <small>kkal</small></span>
        </div>
      </div>
      <div class="stat-badge-card">
        <span class="badge-icon">💚</span>
        <div class="badge-info">
          <span class="badge-lbl">Health Score</span>
          <span class="badge-val">{{ displayStats.healthScore }}<small>%</small></span>
        </div>
      </div>
    </div>

    <!-- Menu & AI Tips -->
    <div class="dashboard-mid-layout">
      <!-- Lunch Box Menu -->
      <div class="menu-display-card">
        <div class="card-header">
          <h3 class="card-title-text">🍽️ Menu Makan Siang Hari Ini</h3>
          <router-link to="/siswa/menu-hari-ini" class="see-all-link">Jadwal Minggu Ini →</router-link>
        </div>
        <div class="menu-content-body">
          <p class="menu-desc">{{ todayMenu?.menu }}</p>
          <div class="menu-meta-tags">
            <span class="meta-pill calorie-pill">🔥 {{ todayMenu?.kalori || '620 kkal' }}</span>
            <span class="meta-pill status-pill">✅ Higienis & Halal</span>
          </div>
        </div>
      </div>

      <!-- AI Smart Recommendation -->
      <div class="ai-tips-card">
        <div class="card-header">
          <h3 class="card-title-text">🤖 Rekomendasi ATLAS AI</h3>
        </div>
        <p class="tips-text">{{ nutritionTip }}</p>
        <router-link to="/siswa/ai-asisten" class="ai-cta-btn">
          Chat Asisten AI →
        </router-link>
      </div>
    </div>

    <!-- Nutrition Progress Section -->
    <div class="nutrition-section-card">
      <div class="card-header" style="margin-bottom: 16px;">
        <h3 class="card-title-text">📊 Progress Nutrisi Hari Ini</h3>
        <span class="badge-lbl" style="font-size: 0.72rem; color: var(--text-muted);">Target Harian Tercapai</span>
      </div>
      <div class="nutrition-bars-grid">
        <div v-for="nut in nutritionData" :key="nut.label" class="nut-bar-row">
          <div class="nut-bar-header">
            <span class="nut-icon">{{ nut.icon }}</span>
            <span class="nut-label">{{ nut.label }}</span>
            <span class="nut-val-tag" :style="{ color: nut.color }">{{ nut.value }}{{ nut.unit }}</span>
          </div>
          <div class="nut-progress-track">
            <div
              class="nut-progress-fill"
              :style="{
                width: nut.value + '%',
                background: nut.color,
                boxShadow: `0 0 6px ${nut.color}66`
              }"
            ></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Gamification Achievement Badges -->
    <div class="achievements-section">
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 14px;">
        <h3 class="section-heading" style="margin: 0;">🏅 Pencapaian & Badge Prestasi</h3>
        <router-link to="/siswa/riwayat" class="see-all-link">Lihat riwayat lengkap →</router-link>
      </div>
      <div class="achievements-grid">
        <div
          v-for="badge in achievements"
          :key="badge.id"
          class="achievement-card"
          :class="{ earned: badge.earned, unearned: !badge.earned }"
          :style="badge.earned ? { borderColor: badge.color, background: badge.bg } : {}"
        >
          <div class="badge-icon-big" :style="badge.earned ? {} : { filter: 'grayscale(1) opacity(0.4)' }">
            {{ badge.icon }}
          </div>
          <div class="badge-text-group">
            <span class="badge-title" :style="badge.earned ? { color: badge.color } : {}">{{ badge.title }}</span>
            <span class="badge-desc">{{ badge.desc }}</span>
            <span class="badge-status" :class="badge.earned ? 'status-earned' : 'status-locked'">
              {{ badge.earned ? '✅ Diraih' : '🔒 Belum Terbuka' }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Actions Section -->
    <div class="student-services-section">
      <h3 class="section-heading">⚡ Layanan Mandiri Siswa</h3>
      <div class="services-actions-grid">
        <router-link to="/siswa/ambil-mbg" class="service-pill-card primary-gradient">
          <span class="service-icon">📥</span>
          <div class="service-info">
            <span class="service-title">Ambil MBG</span>
            <span class="service-desc">Klaim porsi makan siangmu</span>
          </div>
        </router-link>

        <router-link to="/siswa/kembalikan-mbg" class="service-pill-card success-gradient">
          <span class="service-icon">📤</span>
          <div class="service-info">
            <span class="service-title">Kembalikan Wadah</span>
            <span class="service-desc">Scan & kembalikan rantang</span>
          </div>
        </router-link>

        <router-link to="/siswa/ai-asisten" class="service-pill-card ai-gradient">
          <span class="service-icon">🤖</span>
          <div class="service-info">
            <span class="service-title">ATLAS AI Assistant</span>
            <span class="service-desc">Chat & Plate Scanner AI</span>
          </div>
        </router-link>

        <router-link to="/siswa/feedback" class="service-pill-card warning-gradient">
          <span class="service-icon">💬</span>
          <div class="service-info">
            <span class="service-title">Beri Umpan Balik</span>
            <span class="service-desc">Evaluasi rasa & porsi menu</span>
          </div>
        </router-link>
      </div>
    </div>

  </div>
</template>

<style scoped>
.siswa-dashboard-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 860px;
  margin: 0 auto;
}

/* Hero Welcome Card */
.welcome-hero-card {
  background: linear-gradient(135deg, var(--primary) 0%, #1e1930 100%);
  color: white;
  padding: 28px;
  border-radius: var(--radius);
  position: relative;
  overflow: hidden;
  box-shadow: var(--shadow);
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.hero-glow-bubble {
  position: absolute;
  top: -40px;
  right: -40px;
  width: 180px;
  height: 180px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(157, 217, 210, 0.3) 0%, rgba(255, 136, 17, 0.1) 100%);
  filter: blur(30px);
  pointer-events: none;
}

.hero-content {
  position: relative;
  z-index: 2;
}

.hero-top-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  flex-wrap: wrap;
}

.hero-tag {
  background: rgba(244, 208, 111, 0.15);
  border: 1px solid rgba(244, 208, 111, 0.3);
  color: var(--warning);
  font-size: 0.7rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 50px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: inline-block;
  margin-bottom: 10px;
}

.hero-title {
  font-size: 1.45rem;
  font-weight: 800;
  color: #FFF8F0;
  letter-spacing: -0.5px;
}

.hero-subtitle {
  font-size: 0.82rem;
  color: rgba(255, 248, 240, 0.75);
  margin-top: 5px;
}

/* Realtime Clock */
.live-clock-box {
  text-align: right;
  flex-shrink: 0;
}

.clock-time {
  font-size: 1.8rem;
  font-weight: 900;
  color: #F4D06F;
  letter-spacing: 2px;
  font-variant-numeric: tabular-nums;
  text-shadow: 0 0 12px rgba(244, 208, 111, 0.4);
  line-height: 1;
}

.clock-date {
  font-size: 0.68rem;
  color: rgba(255, 248, 240, 0.65);
  margin-top: 4px;
  font-weight: 600;
}

/* Animated Stats Bar */
.quick-stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

@media (max-width: 600px) {
  .quick-stats-grid { grid-template-columns: 1fr; }
  .hero-top-row { flex-direction: column-reverse; }
  .live-clock-box { text-align: left; }
}

.stat-badge-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: var(--shadow-sm);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.stat-badge-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow);
}

.badge-icon { font-size: 1.7rem; }

.badge-info {
  display: flex;
  flex-direction: column;
}

.badge-lbl {
  font-size: 0.65rem;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--text-muted);
  letter-spacing: 0.3px;
}

.badge-val {
  font-size: 1.2rem;
  font-weight: 900;
  color: var(--primary);
  margin-top: 1px;
  font-variant-numeric: tabular-nums;
}

.badge-val small {
  font-size: 0.65rem;
  font-weight: 600;
  margin-left: 1px;
  opacity: 0.7;
}

/* Mid Layout */
.dashboard-mid-layout {
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 16px;
}

@media (max-width: 680px) {
  .dashboard-mid-layout { grid-template-columns: 1fr; }
}

.menu-display-card, .ai-tips-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  box-shadow: var(--shadow-sm);
}

.menu-display-card { border-left: 5px solid var(--danger); }

.ai-tips-card {
  border-left: 5px solid var(--success);
  display: flex;
  flex-direction: column;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.card-title-text {
  font-size: 0.92rem;
  font-weight: 800;
  color: var(--text-h);
}

.see-all-link {
  font-size: 0.72rem;
  color: var(--danger);
  text-decoration: none;
  font-weight: 700;
}

.see-all-link:hover { text-decoration: underline; }

.menu-desc {
  font-size: 0.85rem;
  color: var(--text);
  line-height: 1.6;
  font-weight: 500;
}

.menu-meta-tags {
  display: flex;
  gap: 8px;
  margin-top: 14px;
  flex-wrap: wrap;
}

.meta-pill {
  font-size: 0.7rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 50px;
}

.calorie-pill { background-color: var(--danger-light); color: var(--danger); }
.status-pill { background-color: var(--success-light); color: #1aae88; }

.tips-text {
  font-size: 0.8rem;
  color: var(--text-muted);
  line-height: 1.55;
  font-style: italic;
  flex-grow: 1;
}

.ai-cta-btn {
  display: inline-block;
  margin-top: 12px;
  font-size: 0.75rem;
  font-weight: 800;
  color: var(--primary);
  text-decoration: none;
  padding: 6px 14px;
  border-radius: 50px;
  background: var(--primary-light);
  border: 1px solid rgba(57, 47, 90, 0.15);
  transition: all 0.2s ease;
  text-align: center;
}

.ai-cta-btn:hover {
  background: var(--primary);
  color: white;
}

/* Nutrition Section */
.nutrition-section-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  box-shadow: var(--shadow-sm);
}

.nutrition-bars-grid {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.nut-bar-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.nut-bar-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nut-icon { font-size: 1rem; }

.nut-label {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--text-h);
  flex-grow: 1;
}

.nut-val-tag {
  font-size: 0.8rem;
  font-weight: 800;
}

.nut-progress-track {
  width: 100%;
  height: 8px;
  background-color: var(--primary-light);
  border-radius: 50px;
  overflow: hidden;
}

.nut-progress-fill {
  height: 100%;
  border-radius: 50px;
  transition: width 1.2s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Achievements */
.achievements-section {
  margin-top: 4px;
}

.section-heading {
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--text-h);
  margin-bottom: 14px;
}

.achievements-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

@media (max-width: 540px) {
  .achievements-grid { grid-template-columns: 1fr; }
}

.achievement-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
  border-radius: var(--radius-sm);
  border: 1.5px solid var(--border);
  background-color: var(--bg-card);
  transition: all 0.25s ease;
}

.achievement-card.earned {
  box-shadow: var(--shadow-sm);
}

.achievement-card.unearned {
  opacity: 0.65;
}

.achievement-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow);
}

.badge-icon-big {
  font-size: 2rem;
  flex-shrink: 0;
}

.badge-text-group {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.badge-title {
  font-size: 0.82rem;
  font-weight: 800;
  color: var(--text-h);
}

.badge-desc {
  font-size: 0.68rem;
  color: var(--text-muted);
  line-height: 1.4;
}

.badge-status {
  font-size: 0.65rem;
  font-weight: 700;
  margin-top: 4px;
  padding: 2px 8px;
  border-radius: 50px;
  display: inline-block;
  width: fit-content;
}

.status-earned {
  background-color: var(--success-light);
  color: #1aae88;
}

.status-locked {
  background-color: var(--border);
  color: var(--text-muted);
}

/* Service Actions */
.student-services-section { margin-top: 4px; }

.services-actions-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

@media (max-width: 580px) {
  .services-actions-grid { grid-template-columns: 1fr; }
}

.service-pill-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 20px;
  border-radius: var(--radius);
  text-decoration: none;
  transition: all 0.25s ease;
  border: 1px solid var(--border);
  background-color: var(--bg-card);
  box-shadow: var(--shadow-sm);
}

.service-icon {
  font-size: 2.2rem;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.08));
}

.service-info {
  display: flex;
  flex-direction: column;
}

.service-title {
  font-size: 0.92rem;
  font-weight: 800;
  color: var(--text-h);
}

.service-desc {
  font-size: 0.7rem;
  color: var(--text-muted);
  margin-top: 2px;
}

.service-pill-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(57, 47, 90, 0.1);
}

.primary-gradient:hover {
  background: linear-gradient(to right, var(--bg-card) 0%, var(--danger-light) 100%);
  border-color: var(--danger);
}

.success-gradient:hover {
  background: linear-gradient(to right, var(--bg-card) 0%, var(--success-light) 100%);
  border-color: var(--success);
}

.ai-gradient:hover {
  background: linear-gradient(to right, var(--bg-card) 0%, var(--primary-light) 100%);
  border-color: var(--primary);
}

.warning-gradient:hover {
  background: linear-gradient(to right, var(--bg-card) 0%, var(--warning-light) 100%);
  border-color: var(--warning);
}
</style>
