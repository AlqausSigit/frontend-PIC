<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import MbgBackground from '@/components/theme/MbgBackground.vue'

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
})

const currentUser = computed(() => {
  return authStore.currentUser || { name: 'Siswa Percobaan', role: 'Siswa' }
})

const displayName = computed(() => {
  return currentUser.value?.name || currentUser.value?.nama || 'Siswa'
})

const displayClass = computed(() => {
  return currentUser.value?.kelas || 'XI TJKT 1'
})

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}

const navItems = [
  { path: '/siswa/dashboard', name: 'Beranda', icon: 'home' },
  { path: '/siswa/menu-hari-ini', name: 'Menu', icon: 'menu' },
  { path: '/siswa/ambil-mbg', name: 'Ambil', icon: 'mbg' },
  { path: '/siswa/riwayat', name: 'Riwayat', icon: 'history' },
  { path: '/siswa/ai-asisten', name: 'ATLAS AI', icon: 'ai' },
  { path: '/siswa/feedback', name: 'Feedback', icon: 'feedback' }
]

const isActive = (path) => {
  return route.path === path
}
</script>

<template>
  <div class="student-layout mbg-page-shell">
    <MbgBackground variant="subtle" dense />
    <!-- Header -->
    <header class="student-header">
      <div class="student-profile-summary">
        <div class="avatar-badge">
          <span>{{ displayName.charAt(0).toUpperCase() }}</span>
        </div>
        <div class="profile-meta">
          <span class="greeting">Halo, Selamat Datang!</span>
          <span class="student-name">{{ displayName }}</span>
          <span class="student-subtext">{{ displayClass }}</span>
        </div>
      </div>
      <div style="display: flex; gap: 8px; align-items: center;">
        <button @click="toggleDarkMode" class="btn-theme-toggle" :title="isDarkMode ? 'Mode Terang' : 'Mode Gelap'">
          <svg v-if="isDarkMode" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2.5" fill="none">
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
          <svg v-else viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2.5" fill="none">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        </button>

        <button @click="handleLogout" class="btn-logout" title="Logout">
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2.5" fill="none">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
            <polyline points="16 17 21 12 16 7"></polyline>
            <line x1="21" y1="12" x2="9" y2="12"></line>
          </svg>
        </button>
      </div>
    </header>

    <!-- Main Viewport -->
    <main class="student-viewport">
      <div class="viewport-card">
        <router-view />
      </div>
    </main>

    <!-- Bottom Nav -->
    <nav class="student-bottom-nav">
      <router-link 
        v-for="item in navItems" 
        :key="item.path" 
        :to="item.path"
        class="nav-tab"
        :class="{ active: isActive(item.path) }"
      >
        <span class="tab-icon">
          <svg v-if="item.icon === 'home'" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
          <svg v-else-if="item.icon === 'menu'" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none">
            <line x1="8" y1="6" x2="21" y2="6"></line>
            <line x1="8" y1="12" x2="21" y2="12"></line>
            <line x1="8" y1="18" x2="21" y2="18"></line>
            <line x1="3" y1="6" x2="3.01" y2="6"></line>
            <line x1="3" y1="12" x2="3.01" y2="12"></line>
            <line x1="3" y1="18" x2="3.01" y2="18"></line>
          </svg>
          <svg v-else-if="item.icon === 'mbg'" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none">
            <polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline>
            <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path>
          </svg>
          <svg v-else-if="item.icon === 'history'" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
          <svg v-else-if="item.icon === 'ai'" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
            <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
            <line x1="12" y1="22.08" x2="12" y2="12"/>
          </svg>
          <svg v-else-if="item.icon === 'feedback'" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        </span>
        <span class="tab-label">{{ item.name }}</span>
      </router-link>
    </nav>
  </div>
</template>

<style scoped>
.student-layout {
  min-height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  background-color: var(--bg);
}

.student-header {
  height: 72px;
  background: var(--mbg-gradient-hero);
  color: white;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 4px 20px rgba(57, 47, 90, 0.25);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.student-profile-summary {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar-badge {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--success), var(--warning));
  color: var(--primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 1.25rem;
  box-shadow: 0 3px 10px rgba(157, 217, 210, 0.4);
}

.profile-meta {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.greeting {
  font-size: 0.68rem;
  color: rgba(255, 248, 240, 0.7);
  font-weight: 500;
}

.student-name {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--bg);
}

.student-subtext {
  font-size: 0.65rem;
  color: var(--warning);
  font-weight: 600;
  margin-top: 1px;
}

.btn-theme-toggle {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: var(--warning);
  cursor: pointer;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s ease;
}

.btn-theme-toggle:hover {
  background-color: var(--success-light);
  color: var(--success);
  transform: scale(1.05);
}

.btn-logout {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: var(--warning);
  cursor: pointer;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s ease;
}

.btn-logout:hover {
  background-color: var(--danger);
  color: white;
  transform: scale(1.05);
  box-shadow: 0 4px 10px rgba(255, 136, 17, 0.3);
}

.student-viewport {
  flex-grow: 1;
  padding: 20px 16px 90px 16px;
  overflow-y: auto;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
}

.viewport-card {
  animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.student-bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 72px;
  background-color: var(--floral-white, #fff8f0);
  border-top: 1px solid var(--border);
  display: flex;
  justify-content: space-around;
  align-items: center;
  z-index: 100;
  box-shadow: 0 -5px 25px rgba(57, 47, 90, 0.08);
}

.nav-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.72rem;
  font-weight: 600;
  width: 20%;
  height: 100%;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.nav-tab:hover {
  color: var(--primary);
}

.nav-tab.active {
  color: var(--danger);
}

.tab-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease;
  width: 24px;
  height: 24px;
}

.nav-tab:active .tab-icon {
  transform: scale(0.85);
}

.nav-tab.active .tab-icon {
  color: var(--danger);
  filter: drop-shadow(0 2px 8px rgba(255, 136, 17, 0.45));
}

.tab-label {
  font-size: 0.7rem;
}
</style>
