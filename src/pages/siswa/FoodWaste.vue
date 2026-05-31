<script setup>
import { ref, computed } from 'vue'
import aiApi from '@/api/ai'
import { useToast } from '@/plugins/toast'
import SkeletonBlock from '@/components/ui/SkeletonBlock.vue'

const toast = useToast()
const result = ref(null)
const loading = ref(false)
const fileName = ref('')

const sustainabilityScore = computed(() => {
  if (!result.value) return 0
  return Math.max(40, 100 - result.value.wastePercentage * 2)
})

const handleFile = (e) => {
  const f = e.target.files[0]
  if (f) fileName.value = f.name
}

const detect = async () => {
  if (!fileName.value) {
    toast.warning('Pilih foto sisa makanan dulu')
    return
  }
  loading.value = true
  result.value = null
  try {
    result.value = await aiApi.detectFoodWaste(null)
    toast.success('Analisis food waste selesai')
  } catch {
    toast.error('Gagal menganalisis')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="waste-page">
    <h2 class="page-title">♻️ AI Food Waste</h2>
    <p class="sub">Analisis sisa makanan & skor keberlanjutan</p>

    <div class="upload-card">
      <div class="dropzone" @click="$refs.fi.click()">
        <input ref="fi" type="file" accept="image/*" class="hidden" @change="handleFile" />
        <div class="drop-icon">🔍</div>
        <p>{{ fileName || 'Upload foto sisa makanan' }}</p>
      </div>
      <button v-if="fileName" class="btn btn-primary btn-full" :disabled="loading" @click="detect">
        {{ loading ? 'Menganalisis...' : 'Deteksi Food Waste' }}
      </button>
    </div>

    <SkeletonBlock v-if="loading" height="180px" />

    <div v-if="result && !loading" class="result-card">
      <div class="waste-pct">{{ result.wastePercentage }}%</div>
      <p class="waste-lbl">Estimasi sisa makanan</p>
      <div class="score-row">
        <span>Sustainability Score</span>
        <strong>{{ sustainabilityScore }}/100</strong>
      </div>
      <p class="cat">Kategori: {{ result.foodCategory }}</p>
      <p class="analysis">{{ result.analysis }}</p>
      <div class="tips">💡 {{ result.tips }}</div>
      <p class="insight">Rekomendasi: kurangi porsi sayur jika sering tersisa &gt; 15%.</p>
    </div>
  </div>
</template>

<style scoped>
.page-title { font-size: 1.1rem; font-weight: 800; margin: 0 0 4px; color: var(--text-h); }
.sub { font-size: 0.8rem; color: var(--text-muted); margin: 0 0 16px; }
.upload-card {
  background: var(--bg-card);
  padding: 20px;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  margin-bottom: 16px;
}
.dropzone {
  border: 2px dashed var(--border);
  border-radius: var(--radius-sm);
  padding: 28px;
  text-align: center;
  cursor: pointer;
}
.hidden { display: none; }
.btn-full { width: 100%; margin-top: 14px; }
.result-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 18px;
}
.waste-pct { font-size: 2.2rem; font-weight: 800; color: var(--danger); }
.waste-lbl { font-size: 0.78rem; color: var(--text-muted); margin: 0 0 12px; }
.score-row {
  display: flex;
  justify-content: space-between;
  padding: 10px 12px;
  background: var(--success-light);
  border-radius: var(--radius-sm);
  font-size: 0.8rem;
  margin-bottom: 10px;
}
.cat, .analysis { font-size: 0.8rem; margin: 6px 0; }
.tips {
  margin-top: 12px;
  padding: 10px;
  background: var(--primary-light);
  border-radius: var(--radius-sm);
  font-size: 0.78rem;
}
.insight { font-size: 0.72rem; color: var(--text-muted); margin-top: 10px; }
</style>
