<script setup>
import { ref } from 'vue'

const rating = ref(0)
const komentar = ref('')
const sent = ref(false)

const submit = () => {
  if (rating.value > 0) {
    sent.value = true
    rating.value = 0
    komentar.value = ''
    setTimeout(() => {
      sent.value = false
    }, 4000)
  }
}
</script>

<template>
  <div class="feedback-portal-view">
    <div class="page-heading-box">
      <h2 class="view-title">💬 Umpan Balik Layanan Makanan</h2>
      <p class="view-desc">Berikan penilaian dan masukan Anda mengenai rasa, porsi, dan kualitas menu makanan hari ini.</p>
    </div>

    <div class="feedback-card">
      <div class="form-group-custom">
        <label class="form-label-custom">Bagaimana rasa dan kualitas makanan hari ini?</label>
        <div class="emojis-rating-row">
          <button 
            type="button"
            class="emoji-btn" 
            :class="{ active: rating === 5 }" 
            @click="rating = 5"
          >
            <span class="emoji">😍</span>
            <span class="emoji-lbl">Enak Sekali</span>
          </button>
          <button 
            type="button"
            class="emoji-btn" 
            :class="{ active: rating === 4 }" 
            @click="rating = 4"
          >
            <span class="emoji">😊</span>
            <span class="emoji-lbl">Enak</span>
          </button>
          <button 
            type="button"
            class="emoji-btn" 
            :class="{ active: rating === 3 }" 
            @click="rating = 3"
          >
            <span class="emoji">😐</span>
            <span class="emoji-lbl">Biasa Saja</span>
          </button>
          <button 
            type="button"
            class="emoji-btn" 
            :class="{ active: rating === 2 }" 
            @click="rating = 2"
          >
            <span class="emoji">😕</span>
            <span class="emoji-lbl">Kurang Enak</span>
          </button>
          <button 
            type="button"
            class="emoji-btn" 
            :class="{ active: rating === 1 }" 
            @click="rating = 1"
          >
            <span class="emoji">😡</span>
            <span class="emoji-lbl">Buruk</span>
          </button>
        </div>
      </div>

      <div class="form-group-custom">
        <label class="form-label-custom">Komentar / Saran Tambahan</label>
        <textarea 
          v-model="komentar" 
          class="form-control-custom" 
          rows="4" 
          placeholder="Tulis komentar atau saran kamu di sini (misal: kurangi pedasnya, buahnya segar sekali, dll)..."
        ></textarea>
      </div>

      <button @click="submit" class="btn-feedback-submit" :disabled="rating === 0">
        Kirim Umpan Balik
      </button>

      <transition name="fade">
        <div v-if="sent" class="success-alert-box">
          <span class="alert-icon">🎉</span>
          <p class="alert-message">Terima kasih atas umpan balik kamu! Masukanmu sangat berharga bagi peningkatan gizi sekolah.</p>
        </div>
      </transition>
    </div>
  </div>
</template>

<style scoped>
.feedback-portal-view {
  max-width: 600px;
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

.feedback-card {
  background-color: #ffffff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 24px;
  box-shadow: var(--shadow-sm);
}

.form-group-custom {
  margin-bottom: 24px;
}

.form-label-custom {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--text-h);
  margin-bottom: 12px;
  display: block;
}

.emojis-rating-row {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
  margin-top: 8px;
}

.emoji-btn {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 12px 6px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
}

.emoji-btn:hover {
  border-color: var(--warning);
  background-color: var(--warning-light);
  transform: translateY(-2px);
}

.emoji-btn.active {
  background-color: var(--primary);
  border-color: var(--primary);
  color: white;
  box-shadow: 0 4px 10px rgba(57, 47, 90, 0.2);
}

.emoji {
  font-size: 1.8rem;
}

.emoji-lbl {
  font-size: 0.62rem;
  font-weight: 600;
  color: inherit;
}

.emoji-btn:not(.active) .emoji-lbl {
  color: var(--text-muted);
}

.form-control-custom {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  outline: none;
  font-size: 0.88rem;
  color: var(--primary);
  font-family: inherit;
  resize: vertical;
  background-color: var(--bg);
  transition: all 0.2s ease;
}

.form-control-custom:focus {
  border-color: var(--warning);
  background-color: #ffffff;
}

.btn-feedback-submit {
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
  transition: all 0.2s ease;
}

.btn-feedback-submit:hover:not(:disabled) {
  background: linear-gradient(135deg, var(--primary-hover) 0%, #1e1930 100%);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(57, 47, 90, 0.35);
}

.btn-feedback-submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.success-alert-box {
  margin-top: 20px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  border-radius: var(--radius-sm);
  background-color: var(--success-light);
  border: 1px solid var(--success);
  color: #169373;
  animation: slideIn 0.3s ease;
}

@keyframes slideIn {
  from { opacity: 0; transform: translateY(-5px); }
  to { opacity: 1; transform: translateY(0); }
}

.alert-icon {
  font-size: 1.3rem;
}

.alert-message {
  font-size: 0.8rem;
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
