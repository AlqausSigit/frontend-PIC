<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const isDarkMode = ref(false)

const toggleDarkMode = () => {
  isDarkMode.value = !isDarkMode.value
  if (isDarkMode.value) {
    document.body.classList.add('dark-theme')
    localStorage.setItem('theme', 'dark')
  } else {
    document.body.classList.remove('dark-theme')
    localStorage.setItem('theme', 'light')
  }
}

onMounted(() => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme === 'dark') {
    isDarkMode.value = true
    document.body.classList.add('dark-theme')
  }
  refreshNotificationCount()
})

const menuItems = [
  { path: '/dashboard', name: 'Dashboard', icon: 'dashboard' },
  { path: '/pengambilan', name: 'Pengambilan MBG', icon: 'pengambilan' },
  { path: '/pengembalian', name: 'Pengembalian MBG', icon: 'pengembalian' },
  { path: '/siswa', name: 'Data Siswa', icon: 'siswa' },
  { path: '/guru', name: 'Data Guru', icon: 'guru' },
  { path: '/kelas', name: 'Data Kelas', icon: 'kelas' },
  { path: '/pengguna', name: 'Data Pengguna', icon: 'pengguna' },
  { path: '/monitoring', name: 'Monitoring', icon: 'monitoring' },
  { path: '/laporan', name: 'Rekap Laporan', icon: 'laporan' },
  { path: '/wadah', name: 'Manajemen Wadah', icon: 'wadah' },
  { path: '/kalender', name: 'Kalender & Menu', icon: 'calendar' },
  { path: '/ai-asisten', name: 'Asisten AI', icon: 'ai' },
  { path: '/aktivitas', name: 'Riwayat Aktivitas', icon: 'aktivitas' },
  { path: '/notifikasi', name: 'Notifikasi', icon: 'notifikasi', badge: true },
  { path: '/backup', name: 'Backup Sistem', icon: 'backup' },
  { path: '/pengaturan', name: 'Pengaturan Sistem', icon: 'pengaturan' }
]

const currentUser = computed(() => authStore.currentUser || {})

const filteredMenuItems = computed(() => {
  const role = currentUser.value.role_raw || ''
  return menuItems.filter(item => {
    // Siswa role can't access admin area (router enforces this too)
    if (role === 'siswa') return false
    // Petugas cannot see user management, backup, or settings
    if (role === 'petugas') {
      return !['/pengguna', '/backup', '/pengaturan'].includes(item.path)
    }
    // Admin sees everything
    return true
  })
})

const notificationsCount = ref(0)

const refreshNotificationCount = async () => {
  try {
    const list = await api.notification.getAll()
    notificationsCount.value = list.length
  } catch {
    notificationsCount.value = 0
  }
}

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}

const isActive = (path) => {
  return route.path === path
}
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-brand">
      <div class="brand-logo">
        <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <rect x="5" y="9" width="14" height="10" rx="2" />
          <path d="M8 9V7a4 4 0 0 1 8 0v2" />
          <line x1="5" y1="14" x2="19" y2="14" />
        </svg>
      </div>
      <div class="brand-text">
        <div class="brand-name">ATLAS</div>
        <div class="brand-sub">Aplikasi Tracking Layanan Asupan Siswa</div>
      </div>
    </div>

    <nav class="sidebar-nav">
      <router-link 
        v-for="item in filteredMenuItems" 
        :key="item.path" 
        :to="item.path"
        class="nav-link"
        :class="{ active: isActive(item.path) }"
      >
        <span class="nav-icon">
          <!-- Icon selector -->
          <svg v-if="item.icon === 'dashboard'" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
            <rect x="3" y="3" width="7" height="9"></rect>
            <rect x="14" y="3" width="7" height="5"></rect>
            <rect x="14" y="12" width="7" height="9"></rect>
            <rect x="3" y="16" width="7" height="5"></rect>
          </svg>
          
          <svg v-else-if="item.icon === 'pengambilan'" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M14 2H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/>
            <path d="M14 3v5h5M12 18v-6M9 15l3 3 3-3"/>
          </svg>

          <svg v-else-if="item.icon === 'pengembalian'" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M14 2H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/>
            <path d="M14 3v5h5M12 12v6M9 15l3-3 3 3"/>
          </svg>

          <svg v-else-if="item.icon === 'siswa'" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>

          <svg v-else-if="item.icon === 'kelas'" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>

          <svg v-else-if="item.icon === 'guru'" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
          </svg>

          <svg v-else-if="item.icon === 'pengguna'" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>

          <svg v-else-if="item.icon === 'monitoring'" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path>
            <path d="M22 12A10 10 0 0 0 12 2v10z"></path>
          </svg>

          <svg v-else-if="item.icon === 'laporan'" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>

          <svg v-else-if="item.icon === 'wadah'" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
            <polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline>
            <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path>
          </svg>

          <svg v-else-if="item.icon === 'calendar'" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>

          <svg v-else-if="item.icon === 'ai'" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
            <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
            <line x1="12" y1="22.08" x2="12" y2="12"></line>
          </svg>

          <svg v-else-if="item.icon === 'aktivitas'" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>

          <svg v-else-if="item.icon === 'notifikasi'" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
          </svg>

          <svg v-else-if="item.icon === 'backup'" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M21.2 15c.9-1.2 1.3-2.6 1-4.1-.4-2.3-2.3-4.2-4.6-4.6-1.5-.3-2.9.1-4.1 1-.8-.8-1.9-1.3-3.1-1.3-2.4 0-4.4 1.8-4.7 4.1C2.3 10.9.8 13 1 15.5c.2 2.2 2 3.9 4.2 4H18c2.4 0 4.6-1.8 4.7-4.2-.1-.1-.1-.2-.2-.3z"></path>
          </svg>

          <svg v-else-if="item.icon === 'pengaturan'" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
          </svg>
        </span>
        <span class="nav-text">{{ item.name }}</span>
        <span v-if="item.badge && notificationsCount > 0" class="nav-badge">{{ notificationsCount }}</span>
      </router-link>
    </nav>

    <div class="sidebar-footer">
      <button @click="toggleDarkMode" class="theme-toggle-btn" type="button">
        <span class="nav-icon">
          <svg v-if="isDarkMode" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
          </svg>
          <svg v-else viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        </span>
        <span class="nav-text">{{ isDarkMode ? 'Mode Terang' : 'Mode Gelap' }}</span>
      </button>

      <button @click="handleLogout" class="logout-btn">
        <span class="nav-icon">
          <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
            <polyline points="16 17 21 12 16 7"></polyline>
            <line x1="21" y1="12" x2="9" y2="12"></line>
          </svg>
        </span>
        <span class="nav-text">Logout</span>
      </button>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 250px;
  background: linear-gradient(180deg, var(--space-indigo, #392f5a) 0%, #2a2345 100%);
  border-right: none;
  display: flex;
  flex-direction: column;
  height: 100vh;
  position: sticky;
  top: 0;
  flex-shrink: 0;
  z-index: 100;
  box-shadow: 4px 0 20px rgba(57, 47, 90, 0.25);
}

.sidebar-brand {
  padding: 24px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid rgba(255,255,255,0.08);
}

.brand-logo {
  background: linear-gradient(135deg, #FF8811, #F4D06F);
  color: #392F5A;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(255, 136, 17, 0.35);
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-weight: 800;
  font-size: 1.15rem;
  color: #FFF8F0;
  line-height: 1.2;
  letter-spacing: 0.5px;
}

.brand-sub {
  font-size: 0.62rem;
  color: rgba(157, 217, 210, 0.75);
  line-height: 1.2;
}

.sidebar-nav {
  flex-grow: 1;
  overflow-y: auto;
  padding: 12px 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 20px;
  color: rgba(255, 248, 240, 0.65);
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 500;
  transition: all 0.2s ease;
  border-left: 3px solid transparent;
  margin: 1px 8px;
  border-radius: 8px;
}

.nav-link:hover {
  background: rgba(157, 217, 210, 0.12);
  color: #9DD9D2;
  border-left-color: rgba(157, 217, 210, 0.4);
}

.nav-link.active {
  background: linear-gradient(135deg, rgba(255, 136, 17, 0.2), rgba(244, 208, 111, 0.15));
  border-left: 3px solid #FF8811;
  color: #F4D06F;
  font-weight: 700;
}

.nav-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: inherit;
}

.nav-text {
  flex-grow: 1;
}

.nav-badge {
  background-color: #FF8811;
  color: #fff;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: 10px;
  line-height: 1;
}

.sidebar-footer {
  padding: 16px 12px;
  border-top: 1px solid rgba(255,255,255,0.08);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.theme-toggle-btn, .logout-btn {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  background: none;
  border: none;
  cursor: pointer;
  font-family: var(--font);
  font-size: 0.85rem;
  font-weight: 500;
  text-align: left;
  border-radius: var(--radius-sm);
  transition: var(--transition);
}

.theme-toggle-btn {
  color: rgba(157, 217, 210, 0.85);
}

.theme-toggle-btn:hover {
  background-color: rgba(157, 217, 210, 0.12);
  color: #9DD9D2;
}

.logout-btn {
  color: rgba(255, 136, 17, 0.8);
}

.logout-btn:hover {
  background-color: rgba(255, 136, 17, 0.12);
  color: #FF8811;
}
</style>
