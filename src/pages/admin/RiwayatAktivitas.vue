<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '@/services/api'

const logs = ref([])
const searchQuery = ref('')
const selectedType = ref('Semua Aktivitas')
const activityTypes = ref([])

const loadLogs = async () => {
  logs.value = await api.activity.getAll()
  
  // Extract unique activity names
  const types = new Set(logs.value.map(l => l.activity))
  activityTypes.value = ['Semua Aktivitas', ...Array.from(types)]
}

onMounted(() => {
  loadLogs()
})

const filteredLogs = computed(() => {
  return logs.value.filter(l => {
    const query = searchQuery.value.toLowerCase()
    const matchesSearch = 
      l.user.toLowerCase().includes(query) || 
      l.description.toLowerCase().includes(query)
      
    const matchesType = selectedType.value === 'Semua Aktivitas' || l.activity === selectedType.value
    
    return matchesSearch && matchesType
  })
})
</script>

<template>
  <div class="riwayat-view">
    <div class="page-header">
      <h2 class="page-title">RIWAYAT AKTIVITAS</h2>
    </div>

    <!-- Filters -->
    <div class="card" style="padding: 16px;">
      <div class="form-row">
        <!-- Type -->
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Jenis Aktivitas</label>
          <select v-model="selectedType" class="form-control">
            <option v-for="t in activityTypes" :key="t" :value="t">{{ t }}</option>
          </select>
        </div>
        <!-- Search query -->
        <div class="form-group" style="margin-bottom: 0; grid-column: span 2;">
          <label class="form-label">Cari Riwayat</label>
          <input v-model="searchQuery" type="text" class="form-control" placeholder="Cari berdasarkan pengguna atau keterangan..." />
        </div>
      </div>
    </div>

    <!-- Table -->
    <div class="card" style="padding: 0; overflow: hidden;">
      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th style="width: 60px;">No</th>
              <th style="width: 100px;">Waktu</th>
              <th style="width: 150px;">Pengguna</th>
              <th style="width: 180px;">Aktivitas</th>
              <th>Keterangan</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in filteredLogs" :key="item.id">
              <td>{{ index + 1 }}</td>
              <td style="color: var(--text-muted); font-weight: 500;">{{ item.time }}</td>
              <td style="font-weight: 600; color: var(--text-h);">{{ item.user }}</td>
              <td>
                <span class="badge badge-info">{{ item.activity }}</span>
              </td>
              <td>{{ item.description }}</td>
            </tr>
            <tr v-if="filteredLogs.length === 0">
              <td colspan="5" style="text-align: center; color: var(--text-muted); padding: 24px;">Tidak ada riwayat aktivitas yang cocok.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
