<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '@/services/api'
import { useToast } from '@/plugins/toast'

const toast = useToast()

// Date manipulation states
const currentDate = ref(new Date())
const selectedDate = ref(new Date())
const schedules = ref([])
const showEditForm = ref(false)

// Form fields for scheduling
const formMenu = ref('')
const formCalories = ref('')
const formWasteLimit = ref('5%')

const isSiswa = computed(() => {
  const user = api.auth.getCurrentUser()
  return user ? user.role_raw === 'siswa' : false
})

const loadSchedules = async () => {
  schedules.value = await api.jadwal.getAll()
}

onMounted(async () => {
  await loadSchedules()
  const existing = await api.jadwal.getAll()
  if (existing.length <= 1) {
    const today = new Date()
    
    // Yesterday
    const yesterday = new Date(today)
    yesterday.setDate(today.getDate() - 1)
    
    // Last month date (e.g. 28th of previous month)
    const prevMonthDate = new Date(today.getFullYear(), today.getMonth() - 1, 28)
    const prevMonthDate2 = new Date(today.getFullYear(), today.getMonth() - 1, 15)

    await api.jadwal.create({
      date: yesterday.toISOString().slice(0, 10),
      menu: 'Nasi Uduk, Empal Gentong, Tumis Kacang Panjang, Apel',
      kalori: '680 kkal',
      wasteLimit: '5%'
    })

    await api.jadwal.create({
      date: prevMonthDate.toISOString().slice(0, 10),
      menu: 'Nasi Goreng Merah, Telur Ceplok, Timun, Semangka',
      kalori: '590 kkal',
      wasteLimit: '5%'
    })

    await api.jadwal.create({
      date: prevMonthDate2.toISOString().slice(0, 10),
      menu: 'Nasi Liwet, Ayam Bakar Taliwang, Lalapan, Melon',
      kalori: '630 kkal',
      wasteLimit: '8%'
    })

    await loadSchedules()
  }
})

// Calendar helper calculations
const monthNames = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
]

const currentMonthName = computed(() => monthNames[currentDate.value.getMonth()])
const currentYear = computed(() => currentDate.value.getFullYear())

const daysInMonth = computed(() => {
  const year = currentDate.value.getFullYear()
  const month = currentDate.value.getMonth()
  return new Date(year, month + 1, 0).getDate()
})

const firstDayIndex = computed(() => {
  const year = currentDate.value.getFullYear()
  const month = currentDate.value.getMonth()
  // Get index of first day (0 = Sunday, 1 = Monday, etc.)
  // Shift so 0 = Monday, 6 = Sunday
  const day = new Date(year, month, 1).getDay()
  return day === 0 ? 6 : day - 1
})

const prevMonthDays = computed(() => {
  const year = currentDate.value.getFullYear()
  const month = currentDate.value.getMonth()
  return new Date(year, month, 0).getDate()
})

const calendarDays = computed(() => {
  const days = []
  const year = currentDate.value.getFullYear()
  const month = currentDate.value.getMonth()
  
  // Padding from previous month
  const startDay = firstDayIndex.value
  const prevMax = prevMonthDays.value
  for (let i = startDay - 1; i >= 0; i--) {
    const d = new Date(year, month - 1, prevMax - i)
    days.push({
      date: d,
      dayNum: prevMax - i,
      isCurrentMonth: false,
      dateString: d.toISOString().slice(0, 10)
    })
  }

  // Current month days
  const totalDays = daysInMonth.value
  for (let i = 1; i <= totalDays; i++) {
    const d = new Date(year, month, i)
    days.push({
      date: d,
      dayNum: i,
      isCurrentMonth: true,
      dateString: d.toISOString().slice(0, 10)
    })
  }

  // Padding for next month to complete the grid (usually 42 boxes)
  const remaining = 42 - days.length
  for (let i = 1; i <= remaining; i++) {
    const d = new Date(year, month + 1, i)
    days.push({
      date: d,
      dayNum: i,
      isCurrentMonth: false,
      dateString: d.toISOString().slice(0, 10)
    })
  }

  return days
})

const getScheduleForDate = (dateStr) => {
  return schedules.value.find(s => s.date === dateStr)
}

const selectDay = (day) => {
  selectedDate.value = day.date
  const sched = getScheduleForDate(day.dateString)
  if (sched) {
    formMenu.value = sched.menu
    formCalories.value = sched.kalori
    formWasteLimit.value = sched.wasteLimit
  } else {
    formMenu.value = ''
    formCalories.value = ''
    formWasteLimit.value = '5%'
  }
}

const selectedDateString = computed(() => {
  return selectedDate.value.toISOString().slice(0, 10)
})

const selectedScheduleDetails = computed(() => {
  const str = selectedDateString.value
  const sched = getScheduleForDate(str)
  
  // Mock daily stats for premium presentation
  const seed = selectedDate.value.getDate() + selectedDate.value.getMonth()
  const totalPorsi = seed % 2 === 0 ? 250 : 285
  const sudahAmbil = seed % 3 === 0 ? 190 : (seed % 2 === 0 ? 210 : 250)
  const wadahKembali = Math.round(sudahAmbil * 0.8)
  
  return {
    hasData: !!sched,
    menu: sched?.menu || 'Tidak ada menu terjadwal',
    calories: sched?.kalori || '-',
    wasteLimit: sched?.wasteLimit || '-',
    totalPorsi,
    sudahAmbil,
    belumAmbil: totalPorsi - sudahAmbil,
    wadahKembali,
    wadahPending: sudahAmbil - wadahKembali
  }
})

const nextMonth = () => {
  currentDate.value = new Date(currentDate.value.getFullYear(), currentDate.value.getMonth() + 1, 1)
}

const prevMonth = () => {
  currentDate.value = new Date(currentDate.value.getFullYear(), currentDate.value.getMonth() - 1, 1)
}

const handleSaveMenu = async () => {
  if (!formMenu.value) return

  const dateStr = selectedDateString.value
  const existingIndex = schedules.value.findIndex(s => s.date === dateStr)

  if (existingIndex !== -1) {
    const allScheds = await api.jadwal.getAll()
    const match = allScheds.find(s => s.date === dateStr)
    if (match) {
      match.menu = formMenu.value
      match.kalori = formCalories.value
      match.wasteLimit = formWasteLimit.value
      localStorage.setItem('atlas_jadwal', JSON.stringify(allScheds))
    }
  } else {
    await api.jadwal.create({
      date: dateStr,
      menu: formMenu.value,
      kalori: formCalories.value,
      wasteLimit: formWasteLimit.value
    })
  }

  await loadSchedules()
  showEditForm.value = false
  toast.success('Menu berhasil disimpan untuk tanggal ' + dateStr)
}

const isToday = (dayDate) => {
  const today = new Date()
  return dayDate.getDate() === today.getDate() &&
         dayDate.getMonth() === today.getMonth() &&
         dayDate.getFullYear() === today.getFullYear()
}

const isSelected = (dayDate) => {
  return dayDate.getDate() === selectedDate.value.getDate() &&
         dayDate.getMonth() === selectedDate.value.getMonth() &&
         dayDate.getFullYear() === selectedDate.value.getFullYear()
}
</script>

<template>
  <div class="calendar-view">
    <div class="page-header">
      <h2 class="page-title">KALENDER & JADWAL MENU</h2>
    </div>

    <div class="calendar-layout-grid">
      <!-- Calendar Column -->
      <div class="card calendar-container-card">
        <div class="calendar-header-actions">
          <button @click="prevMonth" class="btn btn-outline btn-sm">
            <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.5" fill="none">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            <span>Bulan Lalu</span>
          </button>
          
          <h3 class="calendar-month-year">{{ currentMonthName }} {{ currentYear }}</h3>
          
          <button @click="nextMonth" class="btn btn-outline btn-sm">
            <span>Bulan Depan</span>
            <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.5" fill="none">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>

        <!-- Week Day Headers -->
        <div class="weekday-grid">
          <div>Sen</div>
          <div>Sel</div>
          <div>Rab</div>
          <div>Kam</div>
          <div>Jum</div>
          <div>Sab</div>
          <div>Min</div>
        </div>

        <!-- Days Grid -->
        <div class="days-grid">
          <button 
            v-for="(day, idx) in calendarDays" 
            :key="idx"
            class="day-box"
            :class="{
              'other-month': !day.isCurrentMonth,
              'today': isToday(day.date),
              'selected': isSelected(day.date),
              'has-schedule': !!getScheduleForDate(day.dateString)
            }"
            @click="selectDay(day)"
          >
            <span class="day-number">{{ day.dayNum }}</span>
            <div v-if="getScheduleForDate(day.dateString)" class="schedule-dot"></div>
          </button>
        </div>
      </div>

      <!-- Detail Panel Column -->
      <div class="card detail-panel-card">
        <div class="panel-header">
          <h3 class="panel-title">
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2.5" fill="none" style="color: var(--primary);">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            Detail Tanggal: {{ selectedDate.getDate() }} {{ monthNames[selectedDate.getMonth()] }} {{ selectedDate.getFullYear() }}
          </h3>
        </div>

        <div class="panel-body">
          <!-- View details -->
          <div v-if="!showEditForm" class="view-details-container">
            <div class="detail-group">
              <label class="detail-label">Menu Makanan Sehat</label>
              <div class="detail-value text-highlight">
                {{ selectedScheduleDetails.menu }}
              </div>
            </div>

            <div class="stats-row">
              <div class="stat-item">
                <span class="stat-title">Kalori</span>
                <span class="stat-num color-blue">{{ selectedScheduleDetails.calories }}</span>
              </div>
              <div class="stat-item">
                <span class="stat-title">Batas Sisa</span>
                <span class="stat-num color-orange">{{ selectedScheduleDetails.wasteLimit }}</span>
              </div>
            </div>

            <!-- Distribution and Return summary -->
            <div class="distribution-summary-box">
              <h4 class="sub-section-title">Ringkasan Distribusi & Wadah</h4>
              <div class="dist-grid">
                <div class="dist-item">
                  <span class="dist-lbl">Total Porsi</span>
                  <span class="dist-val">{{ selectedScheduleDetails.totalPorsi }} porsi</span>
                </div>
                <div class="dist-item">
                  <span class="dist-lbl">Terdistribusi</span>
                  <span class="dist-val color-blue">{{ selectedScheduleDetails.sudahAmbil }} porsi</span>
                </div>
                <div class="dist-item">
                  <span class="dist-lbl">Wadah Kembali</span>
                  <span class="dist-val color-orange">{{ selectedScheduleDetails.wadahKembali }} wadah</span>
                </div>
                <div class="dist-item">
                  <span class="dist-lbl">Wadah Pending</span>
                  <span class="dist-val color-danger">{{ selectedScheduleDetails.wadahPending }} wadah</span>
                </div>
              </div>
            </div>

            <!-- Edit Button for admin/petugas -->
            <button 
              v-if="!isSiswa"
              @click="showEditForm = true" 
              class="btn btn-primary" 
              style="width: 100%; margin-top: 24px;"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
              </svg>
              <span>Jadwalkan / Edit Menu</span>
            </button>
          </div>

          <!-- Edit Form -->
          <div v-else class="edit-menu-form">
            <h4 class="sub-section-title">Input Jadwal Menu Baru</h4>
            
            <div class="form-group">
              <label class="form-label">Menu Makanan Sehat (Gunakan koma sebagai pemisah)</label>
              <textarea 
                v-model="formMenu" 
                class="form-control" 
                rows="3" 
                placeholder="Contoh: Nasi Kuning, Ayam Goreng, Capcay, Pisang"
              ></textarea>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Kandungan Kalori</label>
                <input v-model="formCalories" class="form-control" placeholder="Contoh: 650 kkal" />
              </div>
              <div class="form-group">
                <label class="form-label">Batas Sisa (Waste Limit)</label>
                <select v-model="formWasteLimit" class="form-control">
                  <option>3%</option>
                  <option>5%</option>
                  <option>8%</option>
                  <option>10%</option>
                </select>
              </div>
            </div>

            <div class="form-actions-row">
              <button @click="showEditForm = false" class="btn btn-outline" style="flex: 1;">Batal</button>
              <button @click="handleSaveMenu" class="btn btn-primary" style="flex: 1; background-color: var(--warning);">Simpan</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.calendar-view {
  width: 100%;
}

.calendar-layout-grid {
  display: grid;
  grid-template-columns: 3.2fr 2.2fr;
  gap: 24px;
}

@media (max-width: 1024px) {
  .calendar-layout-grid {
    grid-template-columns: 1fr;
  }
}

.calendar-header-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.calendar-month-year {
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--text-h);
}

.weekday-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  text-align: center;
  font-weight: 700;
  font-size: 0.8rem;
  color: var(--text-muted);
  text-transform: uppercase;
  margin-bottom: 12px;
}

.days-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;
}

.day-box {
  background: white;
  border: 1px solid var(--border);
  aspect-ratio: 1;
  border-radius: var(--radius-sm);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
}

.day-box:hover {
  border-color: var(--primary);
  background-color: var(--primary-light);
}

.day-box.other-month {
  opacity: 0.4;
  background-color: var(--bg);
}

.day-box.today {
  border: 2px solid var(--primary);
}

.day-box.selected {
  background: linear-gradient(135deg, var(--primary), var(--success));
  color: white;
  border-color: var(--primary);
}

.day-box.selected .day-number {
  color: white;
}

.day-number {
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--text-h);
}

.schedule-dot {
  width: 6px;
  height: 6px;
  background-color: var(--warning);
  border-radius: 50%;
  box-shadow: 0 0 6px var(--warning);
}

.day-box.selected .schedule-dot {
  background-color: white;
  box-shadow: none;
}

/* Detail Panel Styles */
.panel-header {
  border-bottom: 1px solid var(--border);
  padding-bottom: 16px;
  margin-bottom: 20px;
}

.panel-title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-h);
  display: flex;
  align-items: center;
  gap: 8px;
}

.detail-group {
  margin-bottom: 20px;
}

.detail-label {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 6px;
  display: block;
}

.detail-value {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text);
  line-height: 1.6;
}

.detail-value.text-highlight {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text-h);
  background-color: var(--primary-light);
  padding: 12px;
  border-radius: var(--radius-sm);
  border-left: 4px solid var(--primary);
}

.stats-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 24px;
}

.stat-item {
  background-color: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 12px;
  display: flex;
  flex-direction: column;
}

.stat-title {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
}

.stat-num {
  font-size: 1.25rem;
  font-weight: 800;
  margin-top: 4px;
}

.color-blue { color: var(--primary); }
.color-orange { color: var(--warning); }
.color-danger { color: var(--danger); }

.distribution-summary-box {
  background-color: var(--bg);
  border: 1px dashed var(--border);
  border-radius: var(--radius);
  padding: 16px;
}

.sub-section-title {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--text-h);
  margin-bottom: 12px;
}

.dist-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px 16px;
}

.dist-item {
  display: flex;
  flex-direction: column;
}

.dist-lbl {
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--text-muted);
}

.dist-val {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--text-h);
  margin-top: 2px;
}

/* Form layout */
.edit-menu-form {
  animation: fadeIn 0.25s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: translateY(0); }
}

.form-actions-row {
  display: flex;
  gap: 12px;
  margin-top: 20px;
}
</style>
