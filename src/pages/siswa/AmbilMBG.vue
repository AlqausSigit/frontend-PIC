<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api'

const authStore = useAuthStore()

const nis = ref('')
const msg = ref('')
const loading = ref(false)
const success = ref(false)

onMounted(() => {
  if (authStore.currentUser && authStore.currentUser.role_raw === 'siswa') {
    nis.value = authStore.currentUser.username || authStore.currentUser.id || ''
  }
})

const handleAmbil = async () => {
  if (!nis.value) {
    msg.value = 'NIS wajib diisi'
    success.value = false
    return
  }

  loading.value = true
  msg.value = ''

  try {
    const res = await api.transaksi.inputPengambilan({ nis: nis.value })
    if (res.success) {
      msg.value = 'Berhasil mengambil MBG! Silakan ambil kotak makan siangmu. 🍱'
      success.value = true
    } else {
      msg.value = res.message
      success.value = false
    }
  } catch (err) {
    msg.value = 'Gagal memproses pengambilan porsi.'
    success.value = false
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="claim-mbg-view">
    <div class="page-heading-box">
      <h2 class="view-title">📥 Ambil Porsi MBG Hari Ini</h2>
      <p class="view-desc">Verifikasi NIS kamu untuk mencatat pengambilan makan siang bergizi gratis.</p>
    </div>

    <div class="claim-card">
      <div class="claim-art">🍱</div>
      <p class="claim-prompt-text">Tekan tombol di bawah untuk mencatat pengambilan porsi makanan Anda hari ini.</p>
      
      <div class="form-group-custom">
        <label class="form-label-custom">NIS Siswa</label>
        <input 
          v-model="nis" 
          type="text" 
          class="form-control-custom" 
          placeholder="Masukkan NIS (Contoh: 20427)" 
          :disabled="loading"
        />
      </div>

      <button @click="handleAmbil" class="btn-claim-submit" :disabled="loading">
        <span v-if="loading" class="spinner"></span>
        <span>{{ loading ? 'Memproses Pengambilan...' : 'Konfirmasi Pengambilan MBG' }}</span>
      </button>

      <transition name="fade">
        <div v-if="msg" class="alert-result-box" :class="{ 'success-box': success, 'error-box': !success }">
          <span class="alert-icon">{{ success ? '✅' : '❌' }}</span>
          <p class="alert-message-text">{{ msg }}</p>
        </div>
      </transition>
    </div>
  </div>
</template>

<style scoped>
.claim-mbg-view {
  max-width: 500px;
  margin: 0 auto;
}

.page-heading-box {
  margin-bottom: 20px;
}

.view-title {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--text-h);
}

.view-desc {
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-top: 4px;
}

.claim-card {
  background-color: #ffffff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 30px 24px;
  box-shadow: var(--shadow-sm);
  text-align: center;
}

.claim-art {
  font-size: 3.5rem;
  margin-bottom: 12px;
  filter: drop-shadow(0 4px 10px rgba(0,0,0,0.08));
}

.claim-prompt-text {
  color: var(--text);
  font-size: 0.85rem;
  margin-bottom: 20px;
  line-height: 1.5;
}

.form-group-custom {
  text-align: left;
  margin-bottom: 20px;
}

.form-label-custom {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--text-h);
  margin-bottom: 6px;
  display: block;
}

.form-control-custom {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  outline: none;
  font-size: 0.9rem;
  color: var(--primary);
  font-family: inherit;
  transition: border-color 0.2s ease;
  background-color: var(--bg);
}

.form-control-custom:focus {
  border-color: var(--danger);
  background-color: #ffffff;
}

.btn-claim-submit {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-hover) 100%);
  color: white;
  border: none;
  border-radius: var(--radius-sm);
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(57, 47, 90, 0.25);
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  transition: all 0.25s ease;
}

.btn-claim-submit:hover:not(:disabled) {
  background: linear-gradient(135deg, var(--primary-hover) 0%, #1e1930 100%);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(57, 47, 90, 0.35);
}

.btn-claim-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.alert-result-box {
  margin-top: 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: var(--radius-sm);
  text-align: left;
  animation: slideIn 0.3s ease;
}

@keyframes slideIn {
  from { opacity: 0; transform: translateY(-5px); }
  to { opacity: 1; transform: translateY(0); }
}

.success-box {
  background-color: var(--success-light);
  border: 1px solid var(--success);
  color: #169373;
}

.error-box {
  background-color: var(--danger-light);
  border: 1px solid var(--danger);
  color: var(--danger);
}

.alert-icon {
  font-size: 1.25rem;
}

.alert-message-text {
  font-size: 0.82rem;
  font-weight: 600;
  line-height: 1.4;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
