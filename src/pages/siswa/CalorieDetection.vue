<script setup>
import { ref } from 'vue'
import aiApi from '@/api/ai'
import { useToast } from '@/plugins/toast'
import SkeletonBlock from '@/components/ui/SkeletonBlock.vue'

const toast = useToast()
const result = ref(null)
const loading = ref(false)
const fileName = ref('')

const handleFile = (e) => {
  const f = e.target.files[0]
  if (f) fileName.value = f.name
}

const detect = async () => {
  if (!fileName.value) {
    toast.warning('Pilih foto makanan terlebih dahulu')
    return
  }
  loading.value = true
  result.value = null
  try {
    const res = await aiApi.detectCalories(null)
    if (res.success) {
      result.value = res
      toast.success('Analisis nutrisi selesai!')
    }
  } catch {
    toast.error('Gagal menganalisis gambar')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="calorie-page">
    <h2 class="page-title">🤖 AI Food Detection</h2>
    <p class="sub">Upload foto makanan untuk estimasi kalori & skor kesehatan</p>

    <div class="upload-card">
      <div class="dropzone" @click="$refs.fi.click()">
        <input ref="fi" type="file" accept="image/*" class="hidden" @change="handleFile" />
        <div class="drop-icon">🧬</div>
        <p>{{ fileName || 'Ketuk untuk upload foto makanan' }}</p>
      </div>
      <button
        v-if="fileName"
        class="btn btn-primary btn-full"
        :disabled="loading"
        @click="detect"
      >
        {{ loading ? 'Menganalisis...' : 'Deteksi Kalori' }}
      </button>
    </div>

    <div v-if="loading" class="result-skeleton">
      <SkeletonBlock height="200px" />
    </div>

    <div v-if="result && !loading" class="result-card">
      <div class="result-header">
        <span>Hasil Deteksi AI</span>
        <span class="health-badge">{{ result.healthScore }}</span>
      </div>
      <div class="calorie-big">{{ result.calories }} <small>kkal</small></div>

      <div class="macro-grid">
        <div><span>Karbohidrat</span><strong>{{ result.nutrients.carbohydrates }}</strong></div>
        <div><span>Protein</span><strong>{{ result.nutrients.protein }}</strong></div>
        <div><span>Lemak</span><strong>{{ result.nutrients.fat }}</strong></div>
        <div><span>Serat</span><strong>{{ result.nutrients.fiber }}</strong></div>
      </div>

      <div class="composition">
        <div v-for="item in result.composition" :key="item.item" class="comp-row">
          <span>{{ item.item }} ({{ item.portion }})</span>
          <strong>{{ item.calories }} kkal</strong>
        </div>
      </div>
      <p class="rec">{{ result.recommendation }}</p>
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
.drop-icon { font-size: 2rem; margin-bottom: 8px; }
.hidden { display: none; }
.btn-full { width: 100%; margin-top: 14px; }
.result-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 18px;
  box-shadow: var(--shadow);
}
.result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 700;
  font-size: 0.85rem;
  margin-bottom: 8px;
}
.health-badge {
  background: var(--success-light);
  color: #2d8a6e;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.72rem;
}
.calorie-big {
  font-size: 2rem;
  font-weight: 800;
  color: var(--primary);
}
.calorie-big small { font-size: 1rem; font-weight: 600; }
.macro-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin: 16px 0;
}
.macro-grid span { font-size: 0.68rem; color: var(--text-muted); display: block; }
.comp-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.78rem;
  padding: 6px 0;
  border-bottom: 1px solid var(--border);
}
.rec { font-size: 0.78rem; color: var(--text-muted); margin: 12px 0 0; }
</style>
