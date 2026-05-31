<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api'
import logoTjkt from '@/assets/logo-tjkt.jpg'
import logoSmk from '@/assets/logo-smk.jpg'
import gedungSmk from '@/assets/gedung-smk.jpg'

const router = useRouter()
const authStore = useAuthStore()

// State
const loading = ref(false)
const error = ref('')
const successMessage = ref('')
const selectedRole = ref('Petugas')
const roles = ['Administrator', 'Petugas', 'Siswa']
const showPassword = ref(false)

// Login Form Fields
const username = ref('')
const password = ref('')

// Feature carousel list for left-side panel
const features = [
  { 
    title: 'Monitor Gizi Harian', 
    desc: 'Memantau kecukupan nilai gizi makanan dan asupan siswa secara real-time.' 
  },
  { 
    title: 'Tracking Wadah Makanan', 
    desc: 'Melacak pengembalian rantang stainless steel untuk menjaga aset fasilitas sekolah.' 
  },
  { 
    title: 'Manajemen Jadwal Menu', 
    desc: 'Menyusun menu makanan sehat bergizi seimbang untuk tumbuh kembang siswa.' 
  },
  { 
    title: 'Rekap Laporan Akurat', 
    desc: 'Menyediakan data statistik asupan gizi siswa secara periodik untuk evaluasi.' 
  }
]
const activeFeature = ref(0)

onMounted(() => {
  setInterval(() => {
    activeFeature.value = (activeFeature.value + 1) % features.length
  }, 4000)
})

// Form Handlers
const handleLogin = async () => {
  if (!username.value) {
    error.value = selectedRole.value === 'Siswa' ? 'NIS Siswa wajib diisi' : 'Email atau Username wajib diisi'
    return
  }
  if (!password.value) {
    error.value = 'Password wajib diisi'
    return
  }

  loading.value = true
  error.value = ''
  successMessage.value = ''

  try {
    const res = await authStore.login(username.value, password.value, selectedRole.value)
    if (res.success) {
      if (res.user.role_raw === 'siswa') {
        router.push('/siswa/dashboard')
      } else {
        router.push('/dashboard')
      }
    } else {
      error.value = res.message || 'Login gagal'
    }
  } catch (e) {
    error.value = 'Tidak dapat terhubung ke server. Pastikan backend Laravel berjalan.'
    console.error(e)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-wrapper">
    <div class="cyber-grid"></div>
    
    <!-- Glowing Ambient Orbs (Blue & Orange theme) -->
    <div class="glow-orb orb-blue"></div>
    <div class="glow-orb orb-orange"></div>

    <div class="login-card-container">
      <!-- Left Visual Tech Branding Panel -->
      <div class="login-visual-panel" :style="{ backgroundImage: `url(${gedungSmk})` }">
        <div class="visual-overlay"></div>
        
        <div class="visual-header">
          <div class="logo-pill">
            <img :src="logoSmk" alt="SMK Tunas Harapan" class="header-logo" />
            <div class="logo-divider"></div>
            <img :src="logoTjkt" alt="Media TJKT" class="header-logo" />
            <span class="logo-text">SMK TH - TJKT</span>
          </div>
        </div>

        <div class="visual-footer">
          <div class="app-branding">
            <h1 class="branding-title">ATLAS</h1>
            <p class="branding-subtitle">Aplikasi Tracking Layanan Asupan Siswa</p>
          </div>
          
          <div class="feature-carousel">
            <div class="carousel-item">
              <h4 class="carousel-title">
                <span class="bullet-dot"></span>
                {{ features[activeFeature].title }}
              </h4>
              <p class="carousel-desc">{{ features[activeFeature].desc }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Login Form Panel -->
      <div class="login-form-panel">
        <div class="form-scroll-container">
          <div class="form-header">
            <div class="header-icon-box">
              <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none">
                <rect x="5" y="9" width="14" height="10" rx="2" />
                <path d="M8 9V7a4 4 0 0 1 8 0v2" />
                <line x1="5" y1="14" x2="19" y2="14" />
              </svg>
            </div>
            <h2 class="form-title">Selamat Datang!</h2>
            <p class="form-subtitle">Silakan pilih role Anda dan masukkan kredensial</p>
          </div>

          <!-- Interactive Role Segment Control -->
          <div class="role-selector-container">
            <div class="role-selector-label">Masuk Sebagai:</div>
            <div class="role-selector">
              <button 
                v-for="r in roles" 
                :key="r"
                type="button"
                class="role-btn" 
                :class="{ active: selectedRole === r }"
                @click="selectedRole = r; error = ''"
              >
                <span class="role-dot" :class="r.toLowerCase().slice(0, 5)"></span>
                {{ r }}
              </button>
            </div>
          </div>

          <!-- Alerts -->
          <div v-if="error" class="alert-box alert-error">
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2.5" fill="none">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <span>{{ error }}</span>
          </div>

          <!-- Login Form -->
          <form @submit.prevent="handleLogin" class="auth-form">
            <div class="form-group-custom">
              <label class="form-label" for="login-username">
                {{ selectedRole === 'Siswa' ? 'NIS Siswa' : 'Email atau Username' }}
              </label>
              <div class="input-wrapper">
                <span class="input-icon">
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </span>
                <input 
                  v-model="username" 
                  type="text" 
                  id="login-username" 
                  class="form-input" 
                  :placeholder="selectedRole === 'Siswa' ? 'Masukkan NIS (Contoh: 20427)' : 'Masukkan email atau username'"
                  :disabled="loading"
                  required
                />
              </div>
            </div>

            <div class="form-group-custom">
              <label class="form-label" for="login-password">Password</label>
              <div class="input-wrapper">
                <span class="input-icon">
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                </span>
                <input 
                  v-model="password" 
                  :type="showPassword ? 'text' : 'password'" 
                  id="login-password" 
                  class="form-input input-password" 
                  :placeholder="selectedRole === 'Siswa' ? 'Masukkan password default (NIS Anda)' : 'Masukkan password'"
                  :disabled="loading"
                  required
                />
                <button 
                  type="button" 
                  class="password-toggle"
                  @click="showPassword = !showPassword"
                  tabindex="-1"
                >
                  <svg v-if="showPassword" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                  <svg v-else viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                </button>
              </div>
              <div class="role-student-tip" v-if="selectedRole === 'Siswa'">
                *Siswa masuk menggunakan NIS sebagai username dan password.
              </div>
            </div>

            <div class="form-utils">
              <label class="remember-me">
                <input type="checkbox" class="checkbox-input" />
                <span class="checkbox-label">Ingat saya</span>
              </label>
              <a href="#" class="forgot-pass" @click.prevent="error = 'Siswa: password default adalah NIS Anda. Petugas: hubungi admin sekolah.'">Lupa password?</a>
            </div>

            <button type="submit" class="btn-submit" :disabled="loading">
              <span v-if="loading" class="spinner"></span>
              <span v-else>Masuk ke Portal</span>
            </button>
          </form>

          <!-- Divider -->
          <div class="divider-text">
            <span>Akses Cepat Portal Sekolah</span>
          </div>

          <!-- Portals Quick Links -->
          <div class="portal-links">
            <a href="https://www.smkthpati.sch.id/" target="_blank" class="portal-pill">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
              <span>Portal SMK TH</span>
            </a>
            <a href="https://files.tjktsmkth.my.id/" target="_blank" class="portal-pill">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none">
                <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                <line x1="6" y1="6" x2="6.01" y2="6"></line>
                <line x1="6" y1="18" x2="6.01" y2="18"></line>
              </svg>
              <span>Data/Files TJKT</span>
            </a>
          </div>

          <div class="form-footer" v-if="selectedRole !== 'Siswa'">
            <p>
              Petugas baru belum punya akun? 
              <router-link to="/register" class="toggle-link">Daftar Sekarang</router-link>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  width: 100vw;
  background: radial-gradient(ellipse at 20% 20%, rgba(57, 47, 90, 0.15) 0%, transparent 55%),
    radial-gradient(ellipse at 80% 80%, rgba(255, 136, 17, 0.12) 0%, transparent 50%),
    var(--floral-white, #fff8f0);
  padding: 24px;
  position: relative;
  overflow: hidden;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
}

.cyber-grid {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background-image:
    linear-gradient(rgba(157, 217, 210, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(157, 217, 210, 0.08) 1px, transparent 1px);
  background-size: 40px 40px;
  z-index: 1;
  pointer-events: none;
}

.glow-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
  z-index: 0;
  pointer-events: none;
}

.orb-blue {
  width: 480px;
  height: 480px;
  background: rgba(157, 217, 210, 0.35);
  top: -120px;
  left: -80px;
}

.orb-orange {
  width: 520px;
  height: 520px;
  background: rgba(244, 208, 111, 0.4);
  bottom: -140px;
  right: -100px;
}

.login-card-container {
  width: 100%;
  max-width: 1050px;
  height: 660px;
  display: flex;
  background: rgba(255, 248, 240, 0.92);
  border: 1px solid rgba(57, 47, 90, 0.1);
  box-shadow: 0 24px 60px rgba(57, 47, 90, 0.15), 0 0 0 1px rgba(157, 217, 210, 0.3);
  backdrop-filter: blur(40px);
  -webkit-backdrop-filter: blur(40px);
  padding: 16px;
  border-radius: 28px;
  z-index: 10;
  overflow: hidden;
}

.login-visual-panel {
  width: 44%;
  height: 100%;
  border-radius: 20px;
  background-size: cover;
  background-position: center;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 40px;
  color: #ffffff;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.visual-overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: linear-gradient(150deg, rgba(57, 47, 90, 0.88) 0%, rgba(157, 217, 210, 0.5) 50%, rgba(255, 136, 17, 0.75) 100%);
  z-index: 1;
}

.visual-header, .visual-footer {
  position: relative;
  z-index: 2;
}

.logo-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 18px;
  background: rgba(255, 248, 240, 0.12);
  border: 1px solid rgba(255, 248, 240, 0.2);
  border-radius: 50px;
  backdrop-filter: blur(10px);
}

.header-logo {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  border: 1.5px solid rgba(255, 255, 255, 0.8);
}

.logo-divider {
  width: 1px;
  height: 16px;
  background-color: rgba(255, 255, 255, 0.3);
}

.logo-text {
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.branding-title {
  font-size: 3.2rem;
  font-weight: 900;
  letter-spacing: 1.5px;
  line-height: 1;
  background: linear-gradient(to right, #FFF8F0, #F4D06F);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.branding-subtitle {
  font-size: 0.9rem;
  font-weight: 500;
  color: rgba(255, 248, 240, 0.88);
  margin-top: 8px;
}

.feature-carousel {
  min-height: 80px;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  padding-top: 20px;
  margin-top: 20px;
}

.carousel-title {
  font-size: 0.95rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
  color: #F4D06F;
}

.bullet-dot {
  width: 8px;
  height: 8px;
  background-color: #F4D06F;
  border-radius: 50%;
  box-shadow: 0 0 10px #F4D06F;
  flex-shrink: 0;
}

.carousel-desc {
  font-size: 0.8rem;
  opacity: 0.88;
  line-height: 1.45;
}

.login-form-panel {
  width: 56%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 24px 48px;
  overflow-y: auto;
  background: var(--floral-white, #fff8f0);
  border-radius: 0 16px 16px 0;
}

.form-scroll-container {
  margin: auto 0;
}

.form-header {
  margin-bottom: 24px;
}

.header-icon-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: rgba(157, 217, 210, 0.25);
  color: var(--space-indigo, #392f5a);
  border: 1px solid rgba(57, 47, 90, 0.12);
  margin-bottom: 12px;
}

.form-title {
  font-size: 1.65rem;
  font-weight: 800;
  color: var(--space-indigo, #392f5a);
  letter-spacing: -0.5px;
}

.form-subtitle {
  font-size: 0.85rem;
  color: var(--text-muted, #7f7895);
  margin-top: 4px;
}

.role-selector-container {
  margin-bottom: 20px;
}

.role-selector-label {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-muted);
  margin-bottom: 8px;
}

.role-selector {
  display: flex;
  background: rgba(157, 217, 210, 0.15);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 4px;
  gap: 4px;
}

.role-btn {
  flex: 1;
  padding: 10px;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--text-muted);
  background: none;
  border: none;
  border-radius: 9px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.role-btn:hover {
  color: var(--space-indigo);
  background: rgba(255, 255, 255, 0.6);
}

.role-btn.active {
  color: var(--space-indigo);
  background: #fff;
  box-shadow: 0 4px 12px rgba(57, 47, 90, 0.1);
  border: 1.5px solid rgba(255, 136, 17, 0.35);
}

.role-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}
.role-dot.admini { background-color: #FF8811; box-shadow: 0 0 6px #FF8811; }
.role-dot.petug  { background-color: #9DD9D2; box-shadow: 0 0 6px #9DD9D2; }
.role-dot.siswa  { background-color: #F4D06F; box-shadow: 0 0 6px #F4D06F; }

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group-custom {
  display: flex;
  flex-direction: column;
}

.form-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--space-indigo);
  margin-bottom: 6px;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 14px;
  color: var(--pearl-aqua);
  display: flex;
  align-items: center;
  pointer-events: none;
}

.form-input {
  width: 100%;
  padding: 12px 16px 12px 42px;
  font-size: 0.85rem;
  font-family: inherit;
  border: 1.5px solid var(--border);
  border-radius: 12px;
  outline: none;
  color: var(--space-indigo);
  background-color: #fff;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.form-input::placeholder {
  color: var(--text-muted);
}

.form-input:focus {
  background-color: #fff;
  border-color: var(--princeton-orange);
  box-shadow: 0 0 0 4px rgba(157, 217, 210, 0.35);
}

.input-password {
  padding-right: 44px;
}

.password-toggle {
  position: absolute;
  right: 14px;
  background: none;
  border: none;
  color: rgba(157, 217, 210, 0.5);
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 0;
}

.password-toggle:hover {
  color: #9DD9D2;
}

.role-student-tip {
  font-size: 0.72rem;
  color: #9DD9D2;
  margin-top: 5px;
  font-weight: 500;
}

.form-utils {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.8rem;
  margin-top: 2px;
}

.remember-me {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.checkbox-input {
  width: 16px;
  height: 16px;
  border-radius: 4px;
  border: 1.5px solid rgba(157, 217, 210, 0.2);
  background-color: rgba(255, 255, 255, 0.04);
  cursor: pointer;
  accent-color: #FF8811;
}

.checkbox-label {
  color: var(--text-muted);
  font-weight: 500;
  user-select: none;
}

.forgot-pass {
  color: var(--space-indigo);
  font-weight: 600;
  text-decoration: none;
}

.forgot-pass:hover {
  color: var(--princeton-orange);
  text-decoration: underline;
}

.btn-submit {
  width: 100%;
  padding: 13px;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--floral-white);
  background: linear-gradient(135deg, var(--space-indigo) 0%, #4a3d72 50%, var(--princeton-orange) 100%);
  border: none;
  border-radius: 12px;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(255, 136, 17, 0.35);
  display: flex;
  justify-content: center;
  align-items: center;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  margin-top: 10px;
}

.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 28px rgba(255, 136, 17, 0.5);
  background: linear-gradient(135deg, #F4D06F 0%, #e07210 100%);
}

.btn-submit:active:not(:disabled) {
  transform: translateY(0);
}

.btn-submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.divider-text {
  display: flex;
  align-items: center;
  text-align: center;
  color: var(--text-muted);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin: 22px 0 14px;
}

.divider-text::before, .divider-text::after {
  content: '';
  flex: 1;
  border-bottom: 1.5px solid rgba(157, 217, 210, 0.1);
}

.divider-text::before { margin-right: 12px; }
.divider-text::after  { margin-left: 12px; }

.portal-links {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

.portal-pill {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 12px;
  font-size: 0.8rem;
  font-weight: 600;
  text-decoration: none;
  color: rgba(157, 217, 210, 0.7);
  background-color: rgba(157, 217, 210, 0.04);
  border: 1.5px solid rgba(157, 217, 210, 0.1);
  border-radius: 12px;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.portal-pill:hover {
  background-color: rgba(157, 217, 210, 0.1);
  border-color: rgba(157, 217, 210, 0.25);
  color: #9DD9D2;
  transform: translateY(-2px);
}

.form-footer {
  text-align: center;
  font-size: 0.85rem;
  color: rgba(255, 248, 240, 0.45);
  font-weight: 500;
  margin-top: 10px;
}

.toggle-link {
  color: #9DD9D2;
  font-weight: 700;
  text-decoration: none;
  margin-left: 4px;
}

.toggle-link:hover {
  color: #F4D06F;
  text-decoration: underline;
}

.alert-box {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 500;
  margin-bottom: 12px;
}

.alert-error {
  background: rgba(255, 136, 17, 0.1);
  border: 1px solid rgba(255, 136, 17, 0.25);
  color: #FF8811;
}

.spinner {
  width: 18px;
  height: 18px;
  border: 2.5px solid rgba(30, 25, 48, 0.3);
  border-top-color: #1e1930;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@media (max-width: 768px) {
  .login-card-container {
    flex-direction: column;
    height: auto;
    border-radius: 20px;
  }
  .login-visual-panel {
    width: 100%;
    height: 180px;
    padding: 24px;
  }
  .login-form-panel {
    width: 100%;
    padding: 24px 20px;
  }
}
</style>
