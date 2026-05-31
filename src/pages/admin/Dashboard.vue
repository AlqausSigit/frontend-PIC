<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/services/api'
import { useToast } from '@/plugins/toast'
import apexchart from 'vue3-apexcharts'
import SmartDashboardPanels from '@/components/dashboard/SmartDashboardPanels.vue'
import { useAnimatedCounter } from '@/composables/useAnimatedCounter'
import { useAutoRefresh } from '@/composables/useAutoRefresh'

const router = useRouter()
const toast = useToast()
const { display: animatedStats, animateMany } = useAnimatedCounter()
const smartPanelsRef = ref(null)
const isLoading = ref(true)

// Dashboard data state
const stats = ref({
  totalSiswa: 1240,
  sudahMengambil: 856,
  belumMengambil: 384,
  rantangKembali: 720,
  chartRingkasan: {
    sudahMengambilPercent: 69,
    belumMengambilPercent: 31,
    sudahMengambilCount: 856,
    belumMengambilCount: 384
  },
  chartGizi: []
})

const recentActivities = ref([])
const notifications = ref([])

// Modals state
const showPengambilanModal = ref(false)
const showPengembalianModal = ref(false)
const showKelasModal = ref(false)
const showQRModal = ref(false)
const isScanning = ref(false)
const qrScanOption = ref('')

// Forms state
const formPengambilan = ref({ nis: '', wadahCode: '', time: '' })
const formPengembalian = ref({ nis: '', condition: 'Baik', time: '' })
const formKelas = ref({ name: '', waliKelas: '' })

// Modal feedback
const submitError = ref('')
const submitSuccessMessage = ref('')
const isSubmitting = ref(false)

const loadDashboardData = async () => {
  try {
    stats.value = await api.dashboard.getOverview()
    const activities = await api.activity.getAll()
    recentActivities.value = activities.slice(0, 5)
    const notifs = await api.notification.getAll()
    notifications.value = notifs.slice(0, 3)

    const smart = await api.dashboard.getSmartToday()
    animateMany([
      ['totalSiswa', stats.value.totalSiswa],
      ['sudah', stats.value.sudahMengambil],
      ['belum', stats.value.belumMengambil],
      ['kembali', stats.value.rantangKembali],
      ['distribusi', smart.distribusiHariIni],
      ['kalori', smart.kaloriTersalurkan]
    ])
    smartPanelsRef.value?.refresh?.()
  } catch (e) {
    console.error('[Dashboard]', e)
    toast.error('Gagal memuat data dari server')
  } finally {
    isLoading.value = false
  }
}

const { formattedLastSync } = useAutoRefresh(async () => {
  loadDashboardData()
}, 15000)

onMounted(() => {
  isLoading.value = true
  loadDashboardData()
})

const displayStat = (key, fallback) => {
  const v = animatedStats.value[key]
  return v !== undefined ? v : fallback
}

const handleBackup = () => {
  isSubmitting.value = true
  setTimeout(() => {
    api.system.createBackup()
    loadDashboardData()
    isSubmitting.value = false
    toast.success('Database backup sistem ATLAS berhasil dibuat dan diarsipkan! 💾')
  }, 1000)
}

const openPengambilan = () => {
  formPengambilan.value = { 
    nis: '', 
    wadahCode: 'WDA-' + Math.floor(Math.random() * 900 + 100), 
    time: new Date().toTimeString().slice(0, 5) 
  }
  submitError.value = ''
  showPengambilanModal.value = true
}

const submitPengambilan = async () => {
  if (!formPengambilan.value.nis) {
    submitError.value = 'NIS Siswa wajib diisi'
    return
  }
  
  isSubmitting.value = true
  const res = await api.transaksi.inputPengambilan(formPengambilan.value)
  isSubmitting.value = false
  
  if (res.success) {
    showPengambilanModal.value = false
    toast.success('Pencatatan pengambilan MBG berhasil disimpan! 🍱')
    loadDashboardData()
  } else {
    submitError.value = res.message
  }
}

const openPengembalian = () => {
  formPengembalian.value = { 
    nis: '', 
    condition: 'Baik', 
    time: new Date().toTimeString().slice(0, 5) 
  }
  submitError.value = ''
  showPengembalianModal.value = true
}

const submitPengembalian = async () => {
  if (!formPengembalian.value.nis) {
    submitError.value = 'NIS Siswa wajib diisi'
    return
  }
  
  isSubmitting.value = true
  const res = await api.transaksi.inputPengembalian(formPengembalian.value)
  isSubmitting.value = false
  
  if (res.success) {
    showPengembalianModal.value = false
    toast.success('Pencatatan pengembalian rantang berhasil diproses! ♻️')
    loadDashboardData()
  } else {
    submitError.value = res.message
  }
}

const openKelas = () => {
  formKelas.value = { name: '', waliKelas: '' }
  submitError.value = ''
  showKelasModal.value = true
}

const submitKelas = async () => {
  if (!formKelas.value.name) {
    submitError.value = 'Nama kelas wajib diisi'
    return
  }
  
  isSubmitting.value = true
  await api.kelas.create(formKelas.value)
  isSubmitting.value = false
  showKelasModal.value = false
  toast.success(`Kelas baru ${formKelas.value.name} berhasil didaftarkan! 🏫`)
  loadDashboardData()
}

const openQRScanner = () => {
  showQRModal.value = true
  isScanning.value = false
  qrScanOption.value = ''
  submitError.value = ''
}

const triggerQRScan = () => {
  if (!qrScanOption.value) {
    submitError.value = 'Silakan pilih target scan terlebih dahulu'
    return
  }
  
  isScanning.value = true
  submitError.value = ''
  
  setTimeout(async () => {
    isScanning.value = false
    showQRModal.value = false
    
    if (qrScanOption.value === 'siswa_ambil') {
      const res = await api.transaksi.inputPengambilan({
        nis: '20427',
        wadahCode: 'WDA-' + Math.floor(Math.random() * 900 + 100),
        time: new Date().toTimeString().slice(0, 5)
      })
      if (res.success) {
        toast.success('QR Code Kartu Siswa Berhasil Discan! Porsi MBG hari ini terdaftar diambil ✅')
      } else {
        toast.error(res.message)
      }
    } else if (qrScanOption.value === 'siswa_kembali') {
      const res = await api.transaksi.inputPengembalian({
        nis: '20427',
        condition: 'Baik',
        time: new Date().toTimeString().slice(0, 5)
      })
      if (res.success) {
        toast.success('QR Rantang Stainless Berhasil Discan! Status wadah kembali tersedia ✅')
      } else {
        toast.error(res.message)
      }
    } else if (qrScanOption.value === 'box_tjkt1') {
      toast.success('QR Code Box Logistik XI TJKT 1 Terverifikasi! Status porsi 36 box terdistribusi ✅')
    } else if (qrScanOption.value === 'box_tjkt2') {
      toast.success('QR Code Box Logistik XI TJKT 2 Terverifikasi! Status porsi 32 box terdistribusi ✅')
    }
    
    loadDashboardData()
  }, 1800)
}

// Donut chart configuration
const donutSeries = computed(() => {
  return [stats.value.sudahMengambil, stats.value.belumMengambil]
})

const donutOptions = computed(() => {
  const isDark = document.body.classList.contains('dark-theme')
  return {
    chart: {
      type: 'donut',
      fontFamily: 'Inter, sans-serif'
    },
    labels: ['Sudah Mengambil', 'Belum Mengambil'],
    colors: ['#9DD9D2', '#FF8811'],
    stroke: {
      show: true,
      colors: isDark ? ['#18132e'] : ['#ffffff'],
      width: 2
    },
    legend: {
      position: 'bottom',
      labels: {
        colors: isDark ? '#ebdcd0' : '#392F5A'
      }
    },
    dataLabels: {
      enabled: true,
      formatter: function (val) {
        return Math.round(val) + "%"
      }
    },
    plotOptions: {
      pie: {
        donut: {
          size: '65%',
          background: 'transparent',
          labels: {
            show: true,
            name: {
              show: true,
              fontSize: '11px',
              color: isDark ? '#9c94b5' : '#7f7895'
            },
            value: {
              show: true,
              fontSize: '16px',
              fontWeight: 'bold',
              color: isDark ? '#ffffff' : '#392F5A',
              formatter: function (val) {
                return val + ' Porsi'
              }
            },
            total: {
              show: true,
              label: 'Total Siswa',
              color: isDark ? '#9c94b5' : '#7f7895',
              formatter: function (w) {
                return w.globals.seriesTotals.reduce((a, b) => a + b, 0) + ' Anak'
              }
            }
          }
        }
      }
    },
    tooltip: {
      theme: isDark ? 'dark' : 'light'
    }
  }
})

// Bar chart configuration
const barSeries = computed(() => {
  return [
    {
      name: 'Sudah Mengambil',
      data: stats.value.chartGizi.map(c => c.sudah)
    },
    {
      name: 'Belum Mengambil',
      data: stats.value.chartGizi.map(c => c.belum)
    }
  ]
})

const barOptions = computed(() => {
  const isDark = document.body.classList.contains('dark-theme')
  return {
    chart: {
      type: 'bar',
      stacked: true,
      toolbar: {
        show: false
      },
      fontFamily: 'Inter, sans-serif'
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '40%',
        borderRadius: 4
      }
    },
    colors: ['#9DD9D2', '#FF8811'],
    dataLabels: {
      enabled: false
    },
    stroke: {
      show: true,
      width: 2,
      colors: ['transparent']
    },
    xaxis: {
      categories: stats.value.chartGizi.map(c => c.kelas),
      labels: {
        style: {
          colors: isDark ? '#ebdcd0' : '#392F5A',
          fontWeight: 600
        }
      },
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      }
    },
    yaxis: {
      labels: {
        style: {
          colors: isDark ? '#9c94b5' : '#7f7895'
        }
      }
    },
    fill: {
      opacity: 1
    },
    legend: {
      position: 'top',
      horizontalAlign: 'right',
      labels: {
        colors: isDark ? '#ebdcd0' : '#392F5A'
      }
    },
    grid: {
      borderColor: isDark ? '#2d264a' : '#f1f3f9'
    },
    tooltip: {
      theme: isDark ? 'dark' : 'light'
    }
  }
})
</script>

<template>
  <div class="dashboard-view">
    <div class="dash-sync-meta">
      <span class="live-pulse"></span>
      Auto-refresh · {{ formattedLastSync() }}
    </div>

    <SmartDashboardPanels
      ref="smartPanelsRef"
      :loading="isLoading"
      :animated-stats="animatedStats"
      @open-qr="openQRScanner"
      @open-pengambilan="openPengambilan"
      @open-pengembalian="openPengembalian"
    />

    <!-- Real-time Warning Banner for Late Boxes -->
    <div class="alert-box alert-error animate-slide-down" style="margin-bottom: 20px; border-left: 5px solid var(--danger); display: flex; align-items: center; gap: 14px;" v-if="stats.belumMengambil > 0">
      <span class="alert-icon" style="font-size: 1.4rem;">⏳</span>
      <div style="text-align: left;">
        <strong style="color: var(--text-h); font-size: 0.85rem; display: block;">Peringatan Sistem: Wadah Stainless Terlambat Kembali!</strong>
        <span style="font-size: 0.78rem; color: var(--text-muted);">
          Sebanyak 8 rantang box stainless steel dari kelas <strong>XI TJKT 1</strong> belum dikembalikan melebihi batas waktu 6 jam sejak porsi diambil.
        </span>
      </div>
    </div>

    <!-- Quick Stats Cards Row -->
    <div class="dashboard-grid">
      <!-- Total Siswa -->
      <div class="stat-card stat-card-blue">
        <div>
          <div class="stat-label">Total Siswa</div>
          <div class="stat-value">{{ displayStat('totalSiswa', stats.totalSiswa).toLocaleString() }}</div>
          <div class="stat-subtext">Siswa terdaftar</div>
        </div>
        <div class="stat-icon">
          <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
        </div>
      </div>
      
      <!-- Sudah Mengambil -->
      <div class="stat-card stat-card-green">
        <div>
          <div class="stat-label">Sudah Mengambil</div>
          <div class="stat-value">{{ displayStat('sudah', stats.sudahMengambil).toLocaleString() }}</div>
          <div class="stat-subtext">Siswa hari ini</div>
        </div>
        <div class="stat-icon">
          <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2.5" fill="none">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
      </div>

      <!-- Belum Mengambil -->
      <div class="stat-card stat-card-orange">
        <div>
          <div class="stat-label">Belum Mengambil</div>
          <div class="stat-value">{{ displayStat('belum', stats.belumMengambil).toLocaleString() }}</div>
          <div class="stat-subtext">Siswa hari ini</div>
        </div>
        <div class="stat-icon">
          <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2.5" fill="none">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </div>
      </div>

      <!-- Rantang Kembali -->
      <div class="stat-card stat-card-purple">
        <div>
          <div class="stat-label">Rantang Kembali</div>
          <div class="stat-value">{{ displayStat('kembali', stats.rantangKembali).toLocaleString() }}</div>
          <div class="stat-subtext">Wadah dikembalikan</div>
        </div>
        <div class="stat-icon">
          <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="9" y1="3" x2="9" y2="21"></line>
          </svg>
        </div>
      </div>
    </div>

    <!-- Charts Row -->
    <div class="dashboard-row-two">
      <!-- Ringkasan Pengambilan MBG (Donut) -->
      <div class="card" style="display: flex; flex-direction: column;">
        <div class="card-title">
          <span>Ringkasan Pengambilan MBG</span>
        </div>
        <div class="chart-container" style="min-height: 240px; display: flex; align-items: center; justify-content: center; width: 100%; flex-grow: 1;">
          <apexchart 
            type="donut" 
            height="240" 
            width="100%"
            :options="donutOptions" 
            :series="donutSeries"
          ></apexchart>
        </div>
      </div>

      <!-- Pengambilan per Kelas (Bar) -->
      <div class="card" style="display: flex; flex-direction: column;">
        <div class="card-title">Pengambilan per Kelas (Hari Ini)</div>
        <div style="height: 240px; position: relative; width: 100%; flex-grow: 1;">
          <apexchart 
            type="bar" 
            height="240" 
            width="100%"
            :options="barOptions" 
            :series="barSeries"
          ></apexchart>
        </div>
      </div>
    </div>

    <!-- Activities, Notifications, and Quick Action Grid -->
    <div class="dashboard-row-three">
      <!-- Aktivitas Terbaru -->
      <div class="card">
        <div class="card-title">Aktivitas Terbaru</div>
        <div class="feed-list">
          <div v-for="act in recentActivities" :key="act.id" class="feed-item">
            <div class="feed-time">{{ act.time }}</div>
            <div class="feed-content">
              <div class="feed-title" style="font-size: 0.8rem; font-weight: 600;">{{ act.user }}</div>
              <div class="feed-desc" style="font-size: 0.75rem;">{{ act.description }}</div>
            </div>
          </div>
        </div>
        <div style="margin-top: 16px; text-align: right;">
          <router-link to="/aktivitas" class="btn btn-sm btn-outline" style="border:none; color: var(--primary);">Lihat semua &rarr;</router-link>
        </div>
      </div>

      <!-- Notifikasi -->
      <div class="card">
        <div class="card-title">Notifikasi</div>
        <div class="feed-list">
          <div v-for="notif in notifications" :key="notif.id" class="feed-item">
            <div class="feed-icon" :style="{ backgroundColor: notif.type === 'warning' ? 'var(--warning-light)' : 'var(--primary-light)', color: notif.type === 'warning' ? '#d19f1d' : 'var(--primary)' }">
              <svg v-if="notif.type === 'warning'" viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              <svg v-else viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="16" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12.01" y2="8"></line>
              </svg>
            </div>
            <div class="feed-content">
              <div class="feed-title" style="font-size: 0.8rem; font-weight: 500;">{{ notif.message }}</div>
              <div class="feed-desc" style="font-size: 0.7rem; color: var(--text-muted);">{{ notif.time }}</div>
            </div>
          </div>
        </div>
        <div style="margin-top: 16px; text-align: right;">
          <router-link to="/notifikasi" class="btn btn-sm btn-outline" style="border:none; color: var(--primary);">Lihat semua &rarr;</router-link>
        </div>
      </div>

      <!-- Quick Action -->
      <div class="card">
        <div class="card-title">Quick Action</div>
        <div class="quick-action-list">
          <!-- Premium QR Code Scanner Simulator button -->
          <button @click="openQRScanner" class="quick-action-btn" style="border-color: var(--danger); background: linear-gradient(135deg, rgba(255, 136, 17, 0.04) 0%, rgba(244, 208, 111, 0.04) 100%);">
            <span class="quick-action-icon" style="color: var(--danger); background: var(--danger-light);">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none">
                <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"></path>
                <line x1="7" y1="12" x2="17" y2="12"></line>
              </svg>
            </span>
            <span style="font-weight: 800;">Simulasi Scan QR Box / Kartu</span>
          </button>

          <button @click="openPengambilan" class="quick-action-btn">
            <span class="quick-action-icon" style="color: var(--primary);">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </span>
            <span>Input Pengambilan MBG</span>
          </button>
          
          <button @click="openPengembalian" class="quick-action-btn">
            <span class="quick-action-icon" style="color: var(--success);">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none">
                <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path>
              </svg>
            </span>
            <span>Input Pengembalian MBG</span>
          </button>

          <button @click="openKelas" class="quick-action-btn">
            <span class="quick-action-icon" style="color: var(--warning);">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <line x1="19" y1="8" x2="19" y2="14"></line>
                <line x1="16" y1="11" x2="22" y2="11"></line>
              </svg>
            </span>
            <span>Tambah Kelas</span>
          </button>

          <button @click="handleBackup" class="quick-action-btn" :disabled="isSubmitting">
            <span class="quick-action-icon" style="color: var(--warning);">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none">
                <path d="M21.2 15c.9-1.2 1.3-2.6 1-4.1-.4-2.3-2.3-4.2-4.6-4.6-1.5-.3-2.9.1-4.1 1-.8-.8-1.9-1.3-3.1-1.3-2.4 0-4.4 1.8-4.7 4.1C2.3 10.9.8 13 1 15.5c.2 2.2 2 3.9 4.2 4H18c2.4 0 4.6-1.8 4.7-4.2-.1-.1-.1-.2-.2-.3z"></path>
              </svg>
            </span>
            <span>Backup Sekarang</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Modals -->
    <!-- Simulasi QR Code Scanner Modal -->
    <div v-if="showQRModal" class="modal-overlay">
      <div class="modal-content" style="max-width: 420px; text-align: center;">
        <div class="modal-header">
          <h3 class="modal-title">📷 Smart QR Code Scanner</h3>
          <button @click="showQRModal = false" class="modal-close">&times;</button>
        </div>
        
        <div v-if="submitError" class="error-alert">{{ submitError }}</div>
        
        <!-- Simulated Camera Viewport -->
        <div class="qr-camera-viewport" style="background: #000; border-radius: 12px; height: 200px; position: relative; overflow: hidden; margin-bottom: 20px; display: flex; align-items: center; justify-content: center; border: 3px solid var(--border);">
          <!-- Scanner radar line -->
          <div class="scanner-radar" :class="{ scanning: isScanning }" style="position: absolute; left: 0; width: 100%; height: 3px; background: #9DD9D2; box-shadow: 0 0 10px #9DD9D2; z-index: 10;"></div>
          
          <!-- Camera focus brackets -->
          <div style="width: 120px; height: 120px; border: 2px dashed rgba(255,255,255,0.4); position: absolute; border-radius: 8px;"></div>
          
          <div v-if="isScanning" style="color: #9DD9D2; font-weight: 700; z-index: 5; font-size: 0.85rem;" class="pulse-text">
            MENGANALISIS QR CODE...
          </div>
          <div v-else style="color: rgba(255,255,255,0.6); font-size: 2rem; z-index: 5;">
            📷
          </div>
        </div>

        <div class="form-group" style="text-align: left;">
          <label class="form-label" style="font-weight: 700;">Pilih Objek untuk Di-scan:</label>
          <select v-model="qrScanOption" class="form-control" :disabled="isScanning">
            <option value="">-- Pilih Target Scan --</option>
            <option value="siswa_ambil">Scan Kartu Siswa NIS 20427 (Ambil MBG)</option>
            <option value="siswa_kembali">Scan Rantang Stainless (Kembalikan Box)</option>
            <option value="box_tjkt1">Scan QR Box Kelas XI TJKT 1 (36 Porsi)</option>
            <option value="box_tjkt2">Scan QR Box Kelas XI TJKT 2 (32 Porsi)</option>
          </select>
        </div>

        <div class="modal-footer" style="margin-top: 20px;">
          <button @click="showQRModal = false" class="btn btn-outline" :disabled="isScanning">Batal</button>
          <button @click="triggerQRScan" class="btn btn-primary" style="background: linear-gradient(135deg, var(--primary) 0%, var(--primary-hover) 100%);" :disabled="isScanning || !qrScanOption">
            {{ isScanning ? 'Sedang Men-scan...' : 'Mulai Scan QR' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Input Pengambilan MBG Modal -->
    <div v-if="showPengambilanModal" class="modal-overlay">
      <div class="modal-content">
        <div class="modal-header">
          <h3 class="modal-title">Input Pengambilan MBG</h3>
          <button @click="showPengambilanModal = false" class="modal-close">&times;</button>
        </div>
        <div v-if="submitError" class="error-alert">{{ submitError }}</div>
        <div class="form-group">
          <label class="form-label">Siswa (NIS atau ID)</label>
          <input v-model="formPengambilan.nis" class="form-control" placeholder="Masukkan NIS Siswa (e.g. 2201010004)" />
        </div>
        <div class="form-group">
          <label class="form-label">Kode Wadah (Rantang)</label>
          <input v-model="formPengambilan.wadahCode" class="form-control" placeholder="Kode Wadah" />
        </div>
        <div class="form-group">
          <label class="form-label">Waktu Ambil</label>
          <input v-model="formPengambilan.time" class="form-control" type="time" />
        </div>
        <div class="modal-footer">
          <button @click="showPengambilanModal = false" class="btn btn-outline">Batal</button>
          <button @click="submitPengambilan" class="btn btn-primary" :disabled="isSubmitting">Simpan</button>
        </div>
      </div>
    </div>

    <!-- Input Pengembalian MBG Modal -->
    <div v-if="showPengembalianModal" class="modal-overlay">
      <div class="modal-content">
        <div class="modal-header">
          <h3 class="modal-title">Input Pengembalian MBG</h3>
          <button @click="showPengembalianModal = false" class="modal-close">&times;</button>
        </div>
        <div v-if="submitError" class="error-alert">{{ submitError }}</div>
        <div class="form-group">
          <label class="form-label">Siswa (NIS atau ID)</label>
          <input v-model="formPengembalian.nis" class="form-control" placeholder="Masukkan NIS Siswa (e.g. 2201010001)" />
        </div>
        <div class="form-group">
          <label class="form-label">Kondisi Wadah</label>
          <select v-model="formPengembalian.condition" class="form-control">
            <option value="Baik">Baik</option>
            <option value="Perlu Perbaikan">Perlu Perbaikan</option>
            <option value="Rusak">Rusak</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Waktu Kembali</label>
          <input v-model="formPengembalian.time" class="form-control" type="time" />
        </div>
        <div class="modal-footer">
          <button @click="showPengembalianModal = false" class="btn btn-outline">Batal</button>
          <button @click="submitPengembalian" class="btn btn-primary" :disabled="isSubmitting">Simpan</button>
        </div>
      </div>
    </div>

    <!-- Tambah Kelas Modal -->
    <div v-if="showKelasModal" class="modal-overlay">
      <div class="modal-content">
        <div class="modal-header">
          <h3 class="modal-title">Tambah Kelas</h3>
          <button @click="showKelasModal = false" class="modal-close">&times;</button>
        </div>
        <div v-if="submitError" class="error-alert">{{ submitError }}</div>
        <div class="form-group">
          <label class="form-label">Nama Kelas</label>
          <input v-model="formKelas.name" class="form-control" placeholder="Contoh: 9D" />
        </div>
        <div class="form-group">
          <label class="form-label">Wali Kelas</label>
          <input v-model="formKelas.waliKelas" class="form-control" placeholder="Nama Guru Wali Kelas" />
        </div>
        <div class="modal-footer">
          <button @click="showKelasModal = false" class="btn btn-outline">Batal</button>
          <button @click="submitKelas" class="btn btn-primary">Simpan</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dashboard-view {
  width: 100%;
}

.dash-sync-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.72rem;
  color: var(--text-muted);
  margin-bottom: 12px;
}

.live-pulse {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #9dd9d2;
  animation: blink 2s infinite;
}

@keyframes blink {
  50% { opacity: 0.35; }
}

.error-alert {
  background-color: var(--danger-light);
  color: var(--danger);
  border: 1px solid rgba(255, 136, 17, 0.2);
  border-radius: var(--radius-sm);
  padding: 8px 12px;
  margin-bottom: 12px;
  font-size: 0.75rem;
  font-weight: 500;
}

/* Simulated QR camera styles */
.qr-camera-viewport {
  box-shadow: inset 0 0 20px rgba(0,0,0,0.8);
}

.scanner-radar {
  top: 0;
  animation: radar-move 2.5s infinite linear;
  display: none;
}

.scanner-radar.scanning {
  display: block;
}

@keyframes radar-move {
  0% { top: 0%; }
  50% { top: 100%; }
  100% { top: 0%; }
}

.pulse-text {
  animation: pulse-glow 1s infinite alternate;
}

@keyframes pulse-glow {
  from { opacity: 0.5; }
  to { opacity: 1; }
}

.animate-slide-down {
  animation: slide-down 0.4s ease-out;
}

@keyframes slide-down {
  from { transform: translateY(-10px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
</style>
