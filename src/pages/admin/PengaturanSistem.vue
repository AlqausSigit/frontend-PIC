<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/services/api'

const router = useRouter()
const activeTab = ref('profil')

const currentUser = ref(null)
const formProfil = ref({ name: '', phone: '', role: '' })
const formPassword = ref({ currentPassword: '', newPassword: '', confirmPassword: '' })

const profilSuccess = ref('')
const profilError = ref('')
const passwordSuccess = ref('')
const passwordError = ref('')

const loadData = () => {
  currentUser.value = api.auth.getCurrentUser()
  if (currentUser.value) {
    formProfil.value = {
      name: currentUser.value.name,
      phone: currentUser.value.phone || '',
      role: currentUser.value.role
    }
  }
}

onMounted(() => {
  loadData()
})

const saveProfil = () => {
  profilError.value = ''
  profilSuccess.value = ''

  if (!formProfil.value.name) {
    profilError.value = 'Nama lengkap wajib diisi'
    return
  }

  if (currentUser.value) {
    const updated = api.pengguna.update(currentUser.value.id, {
      name: formProfil.value.name,
      phone: formProfil.value.phone
    })

    if (updated) {
      // Refresh session
      const config = JSON.parse(localStorage.getItem('atlas_config'))
      config.currentUser = { ...config.currentUser, ...formProfil.value }
      localStorage.setItem('atlas_config', JSON.stringify(config))
      currentUser.value = config.currentUser

      profilSuccess.value = 'Profil berhasil diperbarui!'
    }
  }
}

const savePassword = () => {
  passwordError.value = ''
  passwordSuccess.value = ''

  if (!formPassword.value.newPassword) {
    passwordError.value = 'Password baru wajib diisi'
    return
  }

  if (formPassword.value.newPassword !== formPassword.value.confirmPassword) {
    passwordError.value = 'Konfirmasi password tidak cocok'
    return
  }

  if (formPassword.value.newPassword.length < 6) {
    passwordError.value = 'Password minimal 6 karakter'
    return
  }

  // Mock password change (no actual security, just simulation)
  api.activity.log(currentUser.value?.name || 'Pengguna', 'Ubah Password', 'Password berhasil diubah')
  passwordSuccess.value = 'Password berhasil diperbarui!'
  formPassword.value = { currentPassword: '', newPassword: '', confirmPassword: '' }
}
</script>

<template>
  <div class="pengaturan-view">
    <div class="page-header">
      <h2 class="page-title">PENGATURAN SISTEM</h2>
    </div>

    <div class="pengaturan-layout">
      <!-- Tab Sidebar -->
      <div class="tab-sidebar">
        <button
          v-for="tab in [
            { key: 'profil', label: 'Profil Pengguna', icon: 'user' },
            { key: 'password', label: 'Ubah Password', icon: 'lock' },
            { key: 'sistem', label: 'Info Sistem', icon: 'info' }
          ]"
          :key="tab.key"
          @click="activeTab = tab.key"
          class="tab-btn"
          :class="{ active: activeTab === tab.key }"
        >
          <svg v-if="tab.icon === 'user'" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <svg v-if="tab.icon === 'lock'" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
          </svg>
          <svg v-if="tab.icon === 'info'" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="16" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12.01" y2="8"></line>
          </svg>
          {{ tab.label }}
        </button>
      </div>

      <!-- Tab Content -->
      <div class="tab-content">
        <!-- Profil Pengguna -->
        <div v-if="activeTab === 'profil'" class="card">
          <div class="card-title">Profil Pengguna</div>

          <!-- Avatar Section -->
          <div style="display: flex; align-items: center; gap: 20px; margin-bottom: 24px; padding-bottom: 24px; border-bottom: 1px solid var(--border);">
            <div style="
              width: 80px; height: 80px; border-radius: 50%;
              background: var(--primary-light); color: var(--primary);
              display: flex; align-items: center; justify-content: center;
              font-size: 2rem; font-weight: 700;
            ">
              {{ currentUser?.name?.charAt(0) || 'A' }}
            </div>
            <div>
              <div style="font-size: 1.2rem; font-weight: 700; color: var(--text-h);">{{ currentUser?.name }}</div>
              <div style="font-size: 0.8rem; color: var(--text-muted);">{{ currentUser?.role }}</div>
              <div style="font-size: 0.8rem; color: var(--primary); margin-top: 4px;">@{{ currentUser?.username }}</div>
            </div>
          </div>

          <div v-if="profilSuccess" style="background: var(--success-light); color: var(--success); padding: 10px 14px; border-radius: var(--radius-sm); font-size: 0.8rem; margin-bottom: 16px; font-weight: 500;">
            {{ profilSuccess }}
          </div>
          <div v-if="profilError" style="background: var(--danger-light); color: var(--danger); padding: 10px 14px; border-radius: var(--radius-sm); font-size: 0.8rem; margin-bottom: 16px; font-weight: 500;">
            {{ profilError }}
          </div>

          <div class="form-group">
            <label class="form-label">Nama Lengkap</label>
            <input v-model="formProfil.name" class="form-control" placeholder="Nama lengkap Anda" />
          </div>

          <div class="form-group">
            <label class="form-label">Peran (Role)</label>
            <input :value="formProfil.role" class="form-control" readonly style="background: var(--bg);" />
          </div>

          <div class="form-group">
            <label class="form-label">Nomor WhatsApp / HP</label>
            <input v-model="formProfil.phone" class="form-control" placeholder="Contoh: 0812XXXXXXXX" />
          </div>

          <div style="display: flex; justify-content: flex-end; margin-top: 8px;">
            <button @click="saveProfil" class="btn btn-primary">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              Simpan Perubahan
            </button>
          </div>
        </div>

        <!-- Ubah Password -->
        <div v-if="activeTab === 'password'" class="card">
          <div class="card-title">Ubah Password</div>

          <div v-if="passwordSuccess" style="background: var(--success-light); color: var(--success); padding: 10px 14px; border-radius: var(--radius-sm); font-size: 0.8rem; margin-bottom: 16px; font-weight: 500;">
            {{ passwordSuccess }}
          </div>
          <div v-if="passwordError" style="background: var(--danger-light); color: var(--danger); padding: 10px 14px; border-radius: var(--radius-sm); font-size: 0.8rem; margin-bottom: 16px; font-weight: 500;">
            {{ passwordError }}
          </div>

          <div class="form-group">
            <label class="form-label">Password Saat Ini</label>
            <input v-model="formPassword.currentPassword" type="password" class="form-control" placeholder="Masukkan password saat ini" />
          </div>

          <div class="form-group">
            <label class="form-label">Password Baru</label>
            <input v-model="formPassword.newPassword" type="password" class="form-control" placeholder="Masukkan password baru (min. 6 karakter)" />
          </div>

          <div class="form-group">
            <label class="form-label">Konfirmasi Password Baru</label>
            <input v-model="formPassword.confirmPassword" type="password" class="form-control" placeholder="Ulangi password baru" />
          </div>

          <div style="display: flex; justify-content: flex-end; margin-top: 8px;">
            <button @click="savePassword" class="btn btn-primary">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              Perbarui Password
            </button>
          </div>
        </div>

        <!-- Info Sistem -->
        <div v-if="activeTab === 'sistem'" class="card">
          <div class="card-title">Informasi Sistem</div>

          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">Nama Aplikasi</div>
              <div class="info-value">ATLAS - Aplikasi Tracking Layanan Asupan Siswa</div>
            </div>
            <div class="info-item">
              <div class="info-label">Versi</div>
              <div class="info-value">v1.0.0</div>
            </div>
            <div class="info-item">
              <div class="info-label">Mode</div>
              <div class="info-value">
                <span class="badge badge-success">Production</span>
              </div>
            </div>
            <div class="info-item">
              <div class="info-label">Database</div>
              <div class="info-value">
                <span class="badge badge-info">LocalStorage (Mock)</span>
              </div>
            </div>
            <div class="info-item">
              <div class="info-label">Backend API Endpoint</div>
              <div class="info-value" style="font-family: monospace; font-size: 0.8rem;">http://localhost:8000/api</div>
            </div>
            <div class="info-item">
              <div class="info-label">Frontend Framework</div>
              <div class="info-value">Vue 3 + Vite 8</div>
            </div>
            <div class="info-item">
              <div class="info-label">Dikembangkan oleh</div>
              <div class="info-value">Tim Pengembang ATLAS &copy; 2025</div>
            </div>
          </div>

          <div style="margin-top: 24px; padding-top: 24px; border-top: 1px solid var(--border);">
            <button @click="() => { localStorage.clear(); window.location.reload(); }" class="btn btn-danger btn-sm" style="font-size: 0.8rem;">
              <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.5" fill="none">
                <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path>
              </svg>
              Reset Data (Hapus Semua Data & Reload)
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pengaturan-layout {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 24px;
  align-items: start;
}

.tab-sidebar {
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: white;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 8px;
  box-shadow: var(--shadow);
}

.tab-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border: none;
  background: none;
  color: var(--text);
  cursor: pointer;
  border-radius: var(--radius-sm);
  font-family: var(--font);
  font-size: 0.85rem;
  font-weight: 500;
  transition: var(--transition);
  text-align: left;
}

.tab-btn:hover {
  background: var(--primary-light);
  color: var(--primary);
}

.tab-btn.active {
  background: var(--primary);
  color: white;
}

.tab-content .card {
  margin-bottom: 0;
}

.info-grid {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.info-item {
  display: flex;
  padding: 14px 0;
  border-bottom: 1px solid var(--border);
  gap: 24px;
}

.info-item:last-child {
  border-bottom: none;
}

.info-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-muted);
  min-width: 180px;
  padding-top: 2px;
}

.info-value {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-h);
}

@media (max-width: 768px) {
  .pengaturan-layout {
    grid-template-columns: 1fr;
  }
}
</style>
