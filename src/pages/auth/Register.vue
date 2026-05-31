<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/services/api'
import logoTjkt from '@/assets/logo-tjkt.jpg'
import logoSmk from '@/assets/logo-smk.jpg'
import gedungSmk from '@/assets/gedung-smk.jpg'

const router = useRouter()

// State
const loading = ref(false)
const error = ref('')
const successMessage = ref('')

// Form Fields
const regFullName = ref('')
const regUsername = ref('')
const regEmail = ref('')
const regPassword = ref('')
const regConfirmPassword = ref('')

const showPassword = ref(false)
const showConfirmPassword = ref(false)

const handleRegister = async () => {
  if (!regFullName.value) {
    error.value = 'Nama lengkap wajib diisi'
    return
  }
  if (!regUsername.value) {
    error.value = 'Username wajib diisi'
    return
  }
  if (!regEmail.value) {
    error.value = 'Email wajib diisi'
    return
  }
  if (!regPassword.value) {
    error.value = 'Password wajib diisi'
    return
  }
  if (regPassword.value !== regConfirmPassword.value) {
    error.value = 'Konfirmasi password tidak cocok'
    return
  }

  loading.value = true
  error.value = ''
  successMessage.value = ''

  try {
    const users = await api.pengguna.getAll()
    const isExist = users.some(
      (u) =>
        u.username.toLowerCase() === regUsername.value.toLowerCase() ||
        (u.email && u.email.toLowerCase() === regEmail.value.toLowerCase())
    )

    if (isExist) {
      error.value = 'Username atau Email sudah terdaftar'
      return
    }

    const res = await api.auth.register({
      name: regFullName.value,
      nama: regFullName.value,
      username: regUsername.value.toLowerCase(),
      email: regEmail.value.toLowerCase(),
      password: regPassword.value
    })

    if (res.success) {
      successMessage.value = res.message || 'Registrasi akun berhasil! Mengalihkan ke login...'
      regFullName.value = ''
      regUsername.value = ''
      regEmail.value = ''
      regPassword.value = ''
      regConfirmPassword.value = ''
      setTimeout(() => router.push('/login'), 1500)
    } else {
      error.value = res.message || 'Registrasi gagal, silakan hubungi admin sekolah'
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
  <div class="register-wrapper">
    <div class="cyber-grid"></div>
    
    <!-- Glowing Ambient Orbs (Blue & Orange theme) -->
    <div class="glow-orb orb-blue"></div>
    <div class="glow-orb orb-orange"></div>

    <div class="register-card-container">
      <!-- Left Visual Panel -->
      <div class="register-visual-panel" :style="{ backgroundImage: `url(${gedungSmk})` }">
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
          
          <div class="info-tagline">
            <h4 class="info-title">
              <span class="bullet-dot"></span>
              Registrasi Petugas Baru
            </h4>
            <p class="info-desc">Daftarkan akun petugas untuk mulai memantau distribusi makanan sehat bergizi seimbang.</p>
          </div>
        </div>
      </div>

      <!-- Right Form Panel -->
      <div class="register-form-panel">
        <div class="form-scroll-container">
          <div class="form-header">
            <div class="header-icon-box">
              <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2.5" fill="none">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <line x1="19" y1="8" x2="19" y2="14"></line>
                <line x1="16" y1="11" x2="22" y2="11"></line>
              </svg>
            </div>
            <h2 class="form-title">Buat Akun Petugas</h2>
            <p class="form-subtitle">Lengkapi data untuk mendaftarkan akun baru</p>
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

          <div v-if="successMessage" class="alert-box alert-success">
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2.5" fill="none">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            <span>{{ successMessage }}</span>
          </div>

          <!-- Form -->
          <form @submit.prevent="handleRegister" class="auth-form">
            <div class="form-group-custom">
              <label class="form-label" for="reg-fullname">Nama Lengkap</label>
              <div class="input-wrapper">
                <span class="input-icon">
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </span>
                <input 
                  v-model="regFullName" 
                  type="text" 
                  id="reg-fullname" 
                  class="form-input" 
                  placeholder="Masukkan nama lengkap petugas"
                  :disabled="loading"
                  required
                />
              </div>
            </div>

            <div class="form-row-custom">
              <div class="form-group-custom">
                <label class="form-label" for="reg-username">Username</label>
                <div class="input-wrapper">
                  <span class="input-icon">
                    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </span>
                  <input 
                    v-model="regUsername" 
                    type="text" 
                    id="reg-username" 
                    class="form-input" 
                    placeholder="Buat username"
                    :disabled="loading"
                    required
                  />
                </div>
              </div>

              <div class="form-group-custom">
                <label class="form-label" for="reg-email">Alamat Email</label>
                <div class="input-wrapper">
                  <span class="input-icon">
                    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </span>
                  <input 
                    v-model="regEmail" 
                    type="email" 
                    id="reg-email" 
                    class="form-input" 
                    placeholder="contoh@domain.com"
                    :disabled="loading"
                    required
                  />
                </div>
              </div>
            </div>

            <div class="form-row-custom">
              <div class="form-group-custom">
                <label class="form-label" for="reg-password">Password</label>
                <div class="input-wrapper">
                  <span class="input-icon">
                    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                  </span>
                  <input 
                    v-model="regPassword" 
                    :type="showPassword ? 'text' : 'password'" 
                    id="reg-password" 
                    class="form-input input-password" 
                    placeholder="Sandi baru"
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
              </div>

              <div class="form-group-custom">
                <label class="form-label" for="reg-confirmpass">Konfirmasi Password</label>
                <div class="input-wrapper">
                  <span class="input-icon">
                    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                  </span>
                  <input 
                    v-model="regConfirmPassword" 
                    :type="showConfirmPassword ? 'text' : 'password'" 
                    id="reg-confirmpass" 
                    class="form-input input-password" 
                    placeholder="Ulangi sandi"
                    :disabled="loading"
                    required
                  />
                  <button 
                    type="button" 
                    class="password-toggle"
                    @click="showConfirmPassword = !showConfirmPassword"
                    tabindex="-1"
                  >
                    <svg v-if="showConfirmPassword" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                      <line x1="1" y1="1" x2="23" y2="23"></line>
                    </svg>
                    <svg v-else viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <button type="submit" class="btn-submit btn-submit-orange" :disabled="loading">
              <span v-if="loading" class="spinner"></span>
              <span v-else>Daftar Akun Baru</span>
            </button>
          </form>

          <div class="form-footer">
            <p>
              Sudah memiliki akun petugas? 
              <router-link to="/login" class="toggle-link">Masuk Sekarang</router-link>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.register-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  width: 100vw;
  background: radial-gradient(ellipse at 15% 25%, rgba(57, 47, 90, 0.95) 0%, rgba(20, 14, 38, 1) 70%);
  background-color: #0e0920;
  padding: 24px;
  position: relative;
  overflow: hidden;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
}

.cyber-grid {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image:
    linear-gradient(rgba(157, 217, 210, 0.04) 1.5px, transparent 1.5px),
    linear-gradient(90deg, rgba(157, 217, 210, 0.04) 1.5px, transparent 1.5px);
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
  width: 450px;
  height: 450px;
  background: rgba(57, 47, 90, 0.55);
  top: -100px;
  left: -80px;
}

.orb-orange {
  width: 500px;
  height: 500px;
  background: rgba(255, 136, 17, 0.18);
  bottom: -120px;
  right: -100px;
}

.register-card-container {
  width: 100%;
  max-width: 1050px;
  height: 660px;
  display: flex;
  background: rgba(30, 20, 55, 0.72);
  border: 1px solid rgba(157, 217, 210, 0.12);
  box-shadow: 0 35px 80px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(244, 208, 111, 0.05);
  backdrop-filter: blur(40px);
  -webkit-backdrop-filter: blur(40px);
  padding: 16px;
  border-radius: 28px;
  z-index: 10;
  overflow: hidden;
}

.register-visual-panel {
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
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(150deg, rgba(57, 47, 90, 0.92) 0%, rgba(255, 136, 17, 0.78) 100%);
  z-index: 1;
}

.visual-header,
.visual-footer {
  position: relative;
  z-index: 2;
}

.logo-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 18px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.22);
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

.info-tagline {
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  padding-top: 20px;
  margin-top: 20px;
}

.info-title {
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
}

.info-desc {
  font-size: 0.8rem;
  opacity: 0.88;
  line-height: 1.45;
}

.register-form-panel {
  width: 56%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 24px 48px;
  overflow-y: auto;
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
  background: rgba(255, 136, 17, 0.12);
  color: #FF8811;
  border: 1px solid rgba(255, 136, 17, 0.2);
  margin-bottom: 12px;
}

.form-title {
  font-size: 1.65rem;
  font-weight: 800;
  color: #FFF8F0;
  letter-spacing: -0.5px;
}

.form-subtitle {
  font-size: 0.85rem;
  color: rgba(157, 217, 210, 0.75);
  margin-top: 4px;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group-custom {
  display: flex;
  flex-direction: column;
}

.form-row-custom {
  display: flex;
  gap: 16px;
}

.form-row-custom .form-group-custom {
  flex: 1;
}

.form-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: rgba(157, 217, 210, 0.8);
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
  color: rgba(157, 217, 210, 0.5);
  display: flex;
  align-items: center;
  pointer-events: none;
}

.form-input {
  width: 100%;
  padding: 12px 16px 12px 42px;
  font-size: 0.85rem;
  font-family: inherit;
  border: 1.5px solid rgba(157, 217, 210, 0.12);
  border-radius: 12px;
  outline: none;
  color: #FFF8F0;
  background-color: rgba(255, 248, 240, 0.04);
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.form-input::placeholder {
  color: rgba(255, 248, 240, 0.3);
}

.form-input:focus {
  background-color: rgba(255, 136, 17, 0.06);
  border-color: #FF8811;
  box-shadow: 0 0 0 4px rgba(255, 136, 17, 0.12);
}

.form-input:focus + .input-icon,
.form-input:focus ~ .input-icon {
  color: #f68b1e;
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

.btn-submit {
  width: 100%;
  padding: 12px;
  font-size: 0.9rem;
  font-weight: 700;
  color: #ffffff;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  margin-top: 10px;
}

.btn-submit-orange {
  background: linear-gradient(135deg, #F4D06F 0%, #FF8811 100%);
  color: #392F5A;
  box-shadow: 0 4px 20px rgba(255, 136, 17, 0.35);
}

.btn-submit-orange:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(255, 136, 17, 0.5);
  background: linear-gradient(135deg, #F4D06F 0%, #e07210 100%);
}

.btn-submit-orange:active:not(:disabled) {
  transform: translateY(0);
}

.form-footer {
  text-align: center;
  font-size: 0.85rem;
  color: rgba(255, 248, 240, 0.45);
  font-weight: 500;
  margin-top: 24px;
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
  margin-bottom: 16px;
  text-align: left;
  line-height: 1.4;
}

.alert-error {
  background: rgba(255, 136, 17, 0.1);
  border: 1px solid rgba(255, 136, 17, 0.25);
  color: #FF8811;
}

.alert-success {
  background-color: rgba(157, 217, 210, 0.12);
  color: #9DD9D2;
  border: 1px solid rgba(157, 217, 210, 0.3);
}

.spinner {
  width: 20px;
  height: 20px;
  border: 2.5px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: #ffffff;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@media (max-width: 992px) {
  .register-card-container {
    height: auto;
    max-width: 500px;
    flex-direction: column;
  }
  
  .register-visual-panel {
    width: 100%;
    height: 180px;
    padding: 20px;
    margin-bottom: 20px;
  }
  
  .register-form-panel {
    width: 100%;
    padding: 0;
  }
  
  .branding-title {
    font-size: 2.2rem;
  }
}
</style>
