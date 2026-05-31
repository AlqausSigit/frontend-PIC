<script setup>
import { ref, computed } from 'vue'
import api from '@/services/api'

// Chat state
const promptQuery = ref('')
const isSending = ref(false)
const chatMessages = ref([
  {
    sender: 'ai',
    text: 'Halo! Saya ATLAS AI, asisten nutrisi dan logistik Anda. Ada yang bisa saya bantu hari ini mengenai menu makanan, perhitungan kalori, atau pengelolaan wadah?',
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }
])

// Scanner state
const scanFile = ref(null)
const scanFileName = ref('')
const isScanning = ref(false)
const scanResult = ref(null)
const selectedScanType = ref('food-waste') // 'food-waste' or 'calories'

const triggerChat = () => {
  if (!promptQuery.value.trim() || isSending.value) return
  
  const userText = promptQuery.value
  const userTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  
  chatMessages.value.push({
    sender: 'user',
    text: userText,
    time: userTime
  })
  
  promptQuery.value = ''
  isSending.value = true
  
  // Mock AI response delay
  setTimeout(() => {
    let aiText = ''
    const lowerText = userText.toLowerCase()
    
    if (lowerText.includes('waste') || lowerText.includes('sisa')) {
      aiText = 'Berdasarkan analisis sisa makanan (food waste) minggu ini, rata-rata sisa makanan kelas XI TJKT 1 adalah 8%. Disarankan untuk mengurangi porsi nasi sekitar 50 gram per siswa dan menambahkan variasi rasa pada lauk pauk (terutama sayuran) agar sisa makanan berkurang.'
    } else if (lowerText.includes('kalori') || lowerText.includes('gizi') || lowerText.includes('nutrisi')) {
      aiText = 'Kebutuhan kalori harian rata-rata siswa sekolah menengah adalah 2000-2400 kkal. Menu makan siang MBG saat ini rata-rata menyumbangkan 650 kkal (sekitar 27% dari kebutuhan harian), yang sudah memenuhi standar gizi nasional untuk porsi makan siang.'
    } else if (lowerText.includes('menu') || lowerText.includes('jadwal')) {
      aiText = 'Rekomendasi menu untuk hari Senin depan adalah: Nasi Merah, Daging Sapi Teriyaki, Tumis Brokoli Wortel, Tahu Sutra, dan Pisang Raja. Menu ini kaya akan zat besi, protein tinggi, serat alami, serta memiliki estimasi kalori sebesar 670 kkal.'
    } else if (lowerText.includes('wadah') || lowerText.includes('rantang') || lowerText.includes('kembali')) {
      aiText = 'Tingkat pengembalian rantang hari ini berada di angka 82%. Terdapat 46 wadah yang belum dikembalikan oleh siswa dari kelas XI TJKT 1 dan XI TJKT 4. Notifikasi peringatan pengembalian telah dikirimkan secara otomatis ke wali kelas masing-masing.'
    } else {
      aiText = 'Saya mengerti pertanyaan Anda tentang "' + userText + '". Sebagai asisten ATLAS AI, saya merekomendasikan Anda untuk rutin memantau status kalori makanan harian dan persentase food waste guna memberikan makanan sehat terbaik bagi seluruh siswa SMK Tunas Harapan Pati.'
    }
    
    chatMessages.value.push({
      sender: 'ai',
      text: aiText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    })
    isSending.value = false
    
    // Auto-scroll chat window
    setTimeout(() => {
      const chatBox = document.getElementById('chat-scroll-box')
      if (chatBox) chatBox.scrollTop = chatBox.scrollHeight
    }, 50)
  }, 1200)
}

const handleFileSelect = (e) => {
  const file = e.target.files[0]
  if (file) {
    scanFile.value = file
    scanFileName.value = file.name
    scanResult.value = null
  }
}

const runScanner = async () => {
  if (!scanFile.value || isScanning.value) return
  isScanning.value = true
  
  try {
    if (selectedScanType.value === 'food-waste') {
      const res = await api.ai.detectFoodWaste(scanFile.value)
      scanResult.value = {
        type: 'food-waste',
        title: 'Analisis Food Waste (Sisa Makanan)',
        percentage: res.wastePercentage,
        category: res.foodCategory,
        items: res.detectedItems,
        desc: res.analysis,
        recommendation: res.tips
      }
    } else {
      const res = await api.ai.detectCalories(scanFile.value)
      scanResult.value = {
        type: 'calories',
        title: 'Deteksi Kandungan Kalori & Nutrisi',
        calories: res.calories,
        composition: res.composition,
        score: res.healthScore,
        recommendation: res.recommendation,
        nutrients: res.nutrients
      }
    }
  } catch (err) {
    console.error(err)
  } finally {
    isScanning.value = false
  }
}
</script>

<template>
  <div class="ai-assistant-view">
    <div class="page-header">
      <h2 class="page-title">ASISTEN & ASISTENSI AI (ATLAS INTELLIGENCE)</h2>
    </div>

    <div class="ai-layout-grid">
      <!-- Left Column: AI Chatbot -->
      <div class="card chat-container-card">
        <div class="chat-header">
          <div class="ai-profile">
            <div class="ai-avatar">🤖</div>
            <div class="ai-info">
              <span class="ai-name">ATLAS AI Expert</span>
              <span class="ai-status"><span class="pulse-dot"></span> Online</span>
            </div>
          </div>
        </div>

        <div class="chat-scroll" id="chat-scroll-box">
          <div 
            v-for="(msg, idx) in chatMessages" 
            :key="idx"
            class="msg-row"
            :class="{ 'msg-user': msg.sender === 'user', 'msg-ai': msg.sender === 'ai' }"
          >
            <div class="msg-bubble">
              <p class="msg-text">{{ msg.text }}</p>
              <span class="msg-time">{{ msg.time }}</span>
            </div>
          </div>
          <div v-if="isSending" class="msg-row msg-ai">
            <div class="msg-bubble loading-bubble">
              <div class="loading-dots"><span></span><span></span><span></span></div>
            </div>
          </div>
        </div>

        <form @submit.prevent="triggerChat" class="chat-input-bar">
          <input 
            v-model="promptQuery" 
            type="text" 
            class="form-control chat-input" 
            placeholder="Tanyakan tentang kalori, food waste, menu gizi..." 
            :disabled="isSending"
          />
          <button type="submit" class="btn btn-primary chat-send-btn" :disabled="isSending || !promptQuery.trim()">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </form>
      </div>

      <!-- Right Column: AI Scanner -->
      <div class="card scanner-container-card">
        <div class="scanner-header">
          <h3 class="section-title">📸 AI Smart Plate Scanner</h3>
          <p class="section-desc">Pilih tipe analisis, upload foto makanan sisa/porsi, lalu scan</p>
        </div>

        <div class="scanner-body">
          <!-- Scan Type Tabs -->
          <div class="scan-tabs">
            <button 
              type="button" 
              class="scan-tab" 
              :class="{ active: selectedScanType === 'food-waste' }"
              @click="selectedScanType = 'food-waste'; scanResult = null"
            >
              ♻️ Food Waste
            </button>
            <button 
              type="button" 
              class="scan-tab" 
              :class="{ active: selectedScanType === 'calories' }"
              @click="selectedScanType = 'calories'; scanResult = null"
            >
              🥗 Kalori & Gizi
            </button>
          </div>

          <!-- Drag and Drop Box -->
          <div class="upload-dropzone" @click="$refs.fileInput.click()">
            <input 
              ref="fileInput" 
              type="file" 
              accept="image/*" 
              style="display: none" 
              @change="handleFileSelect"
            />
            <div class="drop-icon">📷</div>
            <div class="drop-text">{{ scanFileName || 'Klik untuk upload foto makanan' }}</div>
            <div class="drop-subtext">Mendukung format PNG, JPG, JPEG</div>
          </div>

          <button 
            v-if="scanFile" 
            @click="runScanner" 
            class="btn btn-primary scan-action-btn"
            :disabled="isScanning"
          >
            <span v-if="isScanning" class="spinner" style="margin-right: 8px;"></span>
            <span>{{ isScanning ? 'Menganalisis Makanan...' : 'Mulai Analisis AI' }}</span>
          </button>

          <!-- Scan Result card -->
          <div v-if="scanResult" class="scan-result-box">
            <div class="result-header">
              <h4>{{ scanResult.title }}</h4>
            </div>

            <!-- Food Waste Result -->
            <div v-if="scanResult.type === 'food-waste'" class="result-details">
              <div class="waste-percentage-radial">
                <span class="percentage-num">{{ scanResult.percentage }}%</span>
                <span class="percentage-lbl">Terbuang (Sisa)</span>
              </div>
              
              <div class="details-list">
                <div class="detail-item">
                  <span class="lbl">Kategori Makanan</span>
                  <span class="val">{{ scanResult.category }}</span>
                </div>
                <div class="detail-item">
                  <span class="lbl">Komponen Terdeteksi</span>
                  <span class="val">{{ scanResult.items.join(', ') }}</span>
                </div>
              </div>

              <div class="analysis-box">
                <span class="box-lbl">Hasil Analisis</span>
                <p class="box-text">{{ scanResult.desc }}</p>
              </div>

              <div class="tip-box">
                <span class="box-lbl">Rekomendasi AI</span>
                <p class="box-text">{{ scanResult.recommendation }}</p>
              </div>
            </div>

            <!-- Calories Result -->
            <div v-else class="result-details">
              <div class="calories-badge-box">
                <span class="calories-val">{{ scanResult.calories }}</span>
                <span class="calories-lbl">Total Kalori (kkal)</span>
              </div>

              <div class="composition-list">
                <span class="box-lbl">Komposisi Kalori</span>
                <div v-for="item in scanResult.composition" :key="item.item" class="comp-row">
                  <span>{{ item.item }} ({{ item.portion }})</span>
                  <span class="weight-bold">{{ item.calories }} kkal</span>
                </div>
              </div>

              <div class="nutrients-row">
                <div class="nut-item">
                  <span class="lbl">Karbo</span>
                  <span class="val">{{ scanResult.nutrients.carbohydrates }}</span>
                </div>
                <div class="nut-item">
                  <span class="lbl">Protein</span>
                  <span class="val">{{ scanResult.nutrients.protein }}</span>
                </div>
                <div class="nut-item">
                  <span class="lbl">Lemak</span>
                  <span class="val">{{ scanResult.nutrients.fat }}</span>
                </div>
                <div class="nut-item">
                  <span class="lbl">Serat</span>
                  <span class="val">{{ scanResult.nutrients.fiber }}</span>
                </div>
              </div>

              <div class="tip-box" style="margin-top: 16px;">
                <span class="box-lbl">Rekomendasi Gizi</span>
                <p class="box-text">{{ scanResult.recommendation }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ai-assistant-view {
  width: 100%;
}

.ai-layout-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

@media (max-width: 992px) {
  .ai-layout-grid {
    grid-template-columns: 1fr;
  }
}

/* Chat Styles */
.chat-container-card {
  display: flex;
  flex-direction: column;
  height: 600px;
  padding: 0;
  overflow: hidden;
}

.chat-header {
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);
  background-color: var(--bg);
}

.ai-profile {
  display: flex;
  align-items: center;
  gap: 12px;
}

.ai-avatar {
  font-size: 1.8rem;
  background-color: var(--primary-light);
  width: 42px;
  height: 42px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 8px rgba(0, 97, 242, 0.1);
}

.ai-info {
  display: flex;
  flex-direction: column;
}

.ai-name {
  font-weight: 700;
  color: var(--text-h);
  font-size: 0.95rem;
}

.ai-status {
  font-size: 0.72rem;
  color: var(--success);
  display: flex;
  align-items: center;
  gap: 4px;
  font-weight: 600;
}

.pulse-dot {
  width: 6px;
  height: 6px;
  background-color: var(--success);
  border-radius: 50%;
  box-shadow: 0 0 6px var(--success);
}

.chat-scroll {
  flex-grow: 1;
  overflow-y: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: var(--bg);
}

.msg-row {
  display: flex;
  width: 100%;
}

.msg-user {
  justify-content: flex-end;
}

.msg-ai {
  justify-content: flex-start;
}

.msg-bubble {
  max-width: 80%;
  padding: 12px 16px;
  border-radius: 14px;
  position: relative;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
}

.msg-user .msg-bubble {
  background-color: var(--primary);
  color: white;
  border-bottom-right-radius: 2px;
}

.msg-ai .msg-bubble {
  background-color: white;
  color: var(--text);
  border-bottom-left-radius: 2px;
  border: 1px solid var(--border);
}

.msg-text {
  font-size: 0.85rem;
  line-height: 1.5;
}

.msg-time {
  font-size: 0.65rem;
  align-self: flex-end;
  margin-top: 4px;
  opacity: 0.7;
}

.msg-user .msg-time {
  color: rgba(255, 255, 255, 0.8);
}

.msg-ai .msg-time {
  color: var(--text-muted);
}

.loading-bubble {
  padding: 10px 20px;
}

.loading-dots {
  display: flex;
  gap: 4px;
}

.loading-dots span {
  width: 6px;
  height: 6px;
  background-color: var(--text-muted);
  border-radius: 50%;
  animation: dot-glow 1.2s infinite ease-in-out;
}

.loading-dots span:nth-child(2) { animation-delay: 0.2s; }
.loading-dots span:nth-child(3) { animation-delay: 0.4s; }

@keyframes dot-glow {
  0%, 100% { opacity: 0.3; transform: scale(0.8); }
  50% { opacity: 1; transform: scale(1.2); }
}

.chat-input-bar {
  display: flex;
  padding: 16px;
  background-color: white;
  border-top: 1px solid var(--border);
  gap: 12px;
}

.chat-input {
  flex-grow: 1;
  border-radius: var(--radius);
}

.chat-send-btn {
  border-radius: var(--radius);
  aspect-ratio: 1;
  padding: 0 16px;
}

/* Scanner Styles */
.scanner-container-card {
  padding: 24px;
  display: flex;
  flex-direction: column;
}

.scanner-header {
  margin-bottom: 20px;
}

.section-title {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--text-h);
}

.section-desc {
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-top: 2px;
}

.scan-tabs {
  display: flex;
  background-color: rgba(57, 47, 90, 0.06);
  padding: 4px;
  border-radius: 12px;
  margin-bottom: 20px;
  gap: 4px;
}

.scan-tab {
  flex: 1;
  border: none;
  background: none;
  padding: 10px;
  font-size: 0.8rem;
  font-weight: 700;
  border-radius: 9px;
  cursor: pointer;
  color: var(--text-muted);
  transition: all 0.2s ease;
}

.scan-tab.active {
  background-color: white;
  color: var(--primary);
  box-shadow: var(--shadow-sm);
}

.upload-dropzone {
  border: 2px dashed var(--border);
  border-radius: var(--radius);
  padding: 40px 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
  background-color: var(--bg);
  margin-bottom: 20px;
}

.upload-dropzone:hover {
  border-color: var(--primary);
  background-color: var(--primary-light);
}

.drop-icon {
  font-size: 2.2rem;
  margin-bottom: 12px;
}

.drop-text {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--text-h);
}

.drop-subtext {
  font-size: 0.72rem;
  color: var(--text-muted);
  margin-top: 4px;
}

.scan-action-btn {
  width: 100%;
  padding: 12px;
  font-weight: 700;
  font-size: 0.9rem;
  margin-bottom: 24px;
  box-shadow: 0 4px 12px rgba(0, 97, 242, 0.2);
}

/* Result Box Styles */
.scan-result-box {
  background-color: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.result-header {
  border-bottom: 1px solid var(--border);
  padding-bottom: 12px;
  margin-bottom: 16px;
}

.result-header h4 {
  font-size: 0.95rem;
  font-weight: 800;
  color: var(--text-h);
}

.waste-percentage-radial {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--warning) 0%, var(--danger) 100%);
  color: white;
  padding: 20px;
  border-radius: 50%;
  width: 120px;
  height: 120px;
  margin: 0 auto 20px;
  box-shadow: 0 8px 20px rgba(246, 139, 30, 0.3);
}

.percentage-num {
  font-size: 2rem;
  font-weight: 900;
  line-height: 1;
}

.percentage-lbl {
  font-size: 0.62rem;
  font-weight: 600;
  opacity: 0.9;
  text-transform: uppercase;
  margin-top: 2px;
}

.calories-badge-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--primary) 0%, var(--success) 100%);
  color: white;
  padding: 20px;
  border-radius: 50%;
  width: 120px;
  height: 120px;
  margin: 0 auto 20px;
  box-shadow: 0 8px 20px rgba(0, 97, 242, 0.25);
}

.calories-val {
  font-size: 1.8rem;
  font-weight: 900;
}

.calories-lbl {
  font-size: 0.65rem;
  font-weight: 600;
  opacity: 0.9;
  text-transform: uppercase;
}

.details-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--border);
}

.lbl {
  color: var(--text-muted);
  font-weight: 500;
}

.val {
  font-weight: 700;
  color: var(--text-h);
}

.analysis-box,
.tip-box {
  background-color: white;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 12px;
  margin-bottom: 12px;
}

.tip-box {
  border-left: 4px solid var(--warning);
}

.analysis-box {
  border-left: 4px solid var(--primary);
}

.box-lbl {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--text-muted);
  margin-bottom: 4px;
  display: block;
}

.box-text {
  font-size: 0.8rem;
  color: var(--text);
  line-height: 1.5;
}

.composition-list {
  margin-bottom: 16px;
}

.comp-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  padding: 6px 0;
  border-bottom: 1px solid #f1f3f9;
}

.weight-bold {
  font-weight: 700;
  color: var(--primary);
}

.nutrients-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-top: 12px;
}

.nut-item {
  background-color: white;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 8px;
  text-align: center;
  display: flex;
  flex-direction: column;
}

.nut-item .lbl {
  font-size: 0.65rem;
}

.nut-item .val {
  font-size: 0.82rem;
  margin-top: 2px;
}
</style>
