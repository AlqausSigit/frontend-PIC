<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const showDropdown = ref(false)
const dropdownRef = ref(null)

const currentUser = computed(() => {
  return authStore.currentUser || { name: 'Admin Sekolah', role: 'Administrator' }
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

const pageTitle = computed(() => {
  return route.name || 'Dashboard'
})

// Current date formatted in Indonesian: 23 Mei 2025 (or current date)
const currentDate = computed(() => {
  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ]
  const d = new Date()
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`
})

const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value
}

const handleOutsideClick = (e) => {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target)) {
    showDropdown.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleOutsideClick)
  refreshNotificationCount()
})

onUnmounted(() => {
  document.removeEventListener('click', handleOutsideClick)
})

const goToProfile = () => {
  showDropdown.value = false
  router.push('/pengaturan')
}

const logout = () => {
  showDropdown.value = false
  authStore.logout()
  router.push('/login')
}
</script>

<template>
  <header class="header">
    <div class="header-left">
      <h1 class="header-title">{{ pageTitle }}</h1>
    </div>
    
    <div class="header-right">
      <!-- Date Display -->
      <div class="header-date">
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" class="date-icon">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
        <span>{{ currentDate }}</span>
      </div>

      <!-- Notifications -->
      <router-link to="/notifikasi" class="header-notifications">
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
          <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
        </svg>
        <span v-if="notificationsCount > 0" class="notifications-badge">{{ notificationsCount }}</span>
      </router-link>

      <!-- Profile Dropdown -->
      <div class="profile-dropdown" ref="dropdownRef">
        <button @click="toggleDropdown" class="profile-trigger">
          <div class="profile-info">
            <span class="profile-name">{{ currentUser.name }}</span>
            <span class="profile-role">{{ currentUser.role }}</span>
          </div>
          <div class="profile-avatar">
            <!-- Simple SVG Avatar -->
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" class="avatar-svg">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path>
            </svg>
          </div>
          <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none" class="arrow-icon">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>

        <!-- Dropdown Menu -->
        <transition name="dropdown-fade">
          <div v-if="showDropdown" class="dropdown-menu">
            <button @click="goToProfile" class="dropdown-item">
              <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              <span>Profil Pengguna</span>
            </button>
            <button @click="goToProfile" class="dropdown-item">
              <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none">
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
              </svg>
              <span>Pengaturan</span>
            </button>
            <div class="dropdown-divider"></div>
            <button @click="logout" class="dropdown-item logout">
              <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
              <span>Logout</span>
            </button>
          </div>
        </transition>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  background-color: var(--floral-white, var(--bg));
  border-bottom: 1px solid var(--border);
  height: 70px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  position: sticky;
  top: 0;
  z-index: 90;
  box-shadow: 0 2px 8px rgba(57, 47, 90, 0.06);
}

.header-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-h);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.header-date {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--space-indigo, var(--text));
  background-color: var(--success-light);
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--border);
}

.date-icon {
  color: var(--pearl-aqua, var(--success));
}

.header-notifications {
  position: relative;
  color: #392F5A;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  transition: all 0.2s ease;
}

.header-notifications:hover {
  background-color: rgba(157, 217, 210, 0.15);
}

.notifications-badge {
  position: absolute;
  top: 2px;
  right: 2px;
  background-color: #FF8811;
  color: white;
  font-size: 0.65rem;
  font-weight: 700;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #FFF8F0;
}

.profile-dropdown {
  position: relative;
}

.profile-trigger {
  display: flex;
  align-items: center;
  gap: 10px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 10px;
  transition: all 0.2s ease;
}

.profile-trigger:hover {
  background-color: rgba(157, 217, 210, 0.12);
}

.profile-info {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  text-align: right;
}

.profile-name {
  font-size: 0.85rem;
  font-weight: 600;
  color: #1e1930;
  line-height: 1.2;
}

.profile-role {
  font-size: 0.7rem;
  color: #7f7895;
  line-height: 1.2;
}

.profile-avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: linear-gradient(135deg, #9DD9D2, #F4D06F);
  color: #392F5A;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(157, 217, 210, 0.4);
}

.avatar-svg {
  opacity: 0.85;
}

.arrow-icon {
  color: #7f7895;
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  background-color: #FFF8F0;
  border: 1px solid #ebdcd0;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(57, 47, 90, 0.12);
  width: 188px;
  padding: 6px 0;
  display: flex;
  flex-direction: column;
  z-index: 110;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 16px;
  background: none;
  border: none;
  width: 100%;
  font-family: var(--font);
  font-size: 0.8rem;
  color: #392F5A;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s ease;
}

.dropdown-item:hover {
  background-color: rgba(157, 217, 210, 0.12);
  color: #FF8811;
}

.dropdown-item.logout {
  color: #FF8811;
}

.dropdown-item.logout:hover {
  background-color: rgba(255, 136, 17, 0.08);
}

.dropdown-divider {
  height: 1px;
  background-color: #ebdcd0;
  margin: 4px 0;
}

/* Transition */
.dropdown-fade-enter-active,
.dropdown-fade-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.dropdown-fade-enter-from,
.dropdown-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>