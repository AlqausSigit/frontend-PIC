<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '@/services/api'

const containers = ref([])
const searchQuery = ref('')

// Modal state
const showModal = ref(false)
const isEdit = ref(false)
const modalError = ref('')

const form = ref({
  id: '',
  code: '',
  type: 'Rantang Stainless',
  status: 'Tersedia',
  condition: 'Baik',
  description: ''
})

const loadData = async () => {
  containers.value = await api.wadah.getAll()
}

onMounted(() => {
  loadData()
})

const filteredContainers = computed(() => {
  if (!searchQuery.value) return containers.value
  const query = searchQuery.value.toLowerCase()
  return containers.value.filter(c => 
    c.code.toLowerCase().includes(query) || 
    c.type.toLowerCase().includes(query) ||
    c.status.toLowerCase().includes(query) ||
    c.condition.toLowerCase().includes(query) ||
    (c.description && c.description.toLowerCase().includes(query))
  )
})

const openAddModal = () => {
  isEdit.value = false
  form.value = {
    id: '',
    code: 'WDA-' + Math.floor(Math.random() * 900 + 100),
    type: 'Rantang Stainless',
    status: 'Tersedia',
    condition: 'Baik',
    description: 'Tersedia di rak'
  }
  modalError.value = ''
  showModal.value = true
}

const openEditModal = (item) => {
  isEdit.value = true
  form.value = { ...item }
  modalError.value = ''
  showModal.value = true
}

const submitForm = async () => {
  if (!form.value.code) {
    modalError.value = 'Kode wadah wajib diisi'
    return
  }

  if (!isEdit.value) {
    const existing = containers.value.find(c => c.code.toLowerCase() === form.value.code.toLowerCase())
    if (existing) {
      modalError.value = 'Kode wadah sudah terdaftar'
      return
    }
    await api.wadah.create(form.value)
  } else {
    await api.wadah.update(form.value.id, form.value)
  }

  showModal.value = false
  await loadData()
}

const handleDelete = async (id) => {
  if (confirm('Apakah Anda yakin ingin menghapus wadah ini?')) {
    await api.wadah.delete(id)
    await loadData()
  }
}

const isSiswa = computed(() => {
  const user = api.auth.getCurrentUser()
  return user ? user.role_raw === 'siswa' : false
})
</script>

<template>
  <div class="wadah-view">
    <div class="page-header">
      <h2 class="page-title">MANAJEMEN WADAH</h2>
      <button v-if="!isSiswa" @click="openAddModal" class="btn btn-primary">
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        <span>Tambah Wadah</span>
      </button>
    </div>

    <!-- Search -->
    <div class="card" style="padding: 16px;">
      <div class="form-row">
        <div class="form-group" style="margin-bottom: 0; grid-column: span 3;">
          <label class="form-label">Cari Wadah</label>
          <input v-model="searchQuery" type="text" class="form-control" placeholder="Cari kode wadah, tipe, status, kondisi, keterangan..." />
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
              <th>Kode Wadah</th>
              <th>Jenis</th>
              <th>Status</th>
              <th>Kondisi</th>
              <th>Keterangan</th>
              <th v-if="!isSiswa" style="width: 100px; text-align: center;">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in filteredContainers" :key="item.id">
              <td>{{ index + 1 }}</td>
              <td style="font-weight: 700; font-family: monospace;">{{ item.code }}</td>
              <td>{{ item.type }}</td>
              <td>
                <span class="badge" 
                      :class="{ 
                        'badge-success': item.status === 'Tersedia', 
                        'badge-warning': item.status === 'Dipakai',
                        'badge-danger': item.status === 'Rusak' 
                      }">
                  {{ item.status }}
                </span>
              </td>
              <td>
                <span class="badge"
                      :class="{
                        'badge-success': item.condition === 'Baik',
                        'badge-warning': item.condition === 'Perlu Perbaikan',
                        'badge-danger': item.condition === 'Rusak'
                      }">
                  {{ item.condition }}
                </span>
              </td>
              <td>{{ item.description || '-' }}</td>
              <td v-if="!isSiswa" style="text-align: center;">
                <div style="display: flex; gap: 8px; justify-content: center;">
                  <!-- Edit -->
                  <button @click="openEditModal(item)" class="btn btn-sm btn-outline" style="padding: 4px; border: none; color: var(--primary);">
                    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                      <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                  </button>
                  <!-- Delete -->
                  <button @click="handleDelete(item.id)" class="btn btn-sm btn-outline" style="padding: 4px; border: none; color: var(--danger);">
                    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none">
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                      <line x1="10" y1="11" x2="10" y2="17"></line>
                      <line x1="14" y1="11" x2="14" y2="17"></line>
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredContainers.length === 0">
              <td :colspan="isSiswa ? 6 : 7" style="text-align: center; color: var(--text-muted); padding: 24px;">Tidak ada data wadah yang cocok.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="modal-overlay">
      <div class="modal-content">
        <div class="modal-header">
          <h3 class="modal-title">{{ isEdit ? 'Edit Wadah' : 'Tambah Wadah' }}</h3>
          <button @click="showModal = false" class="modal-close">&times;</button>
        </div>
        <div v-if="modalError" class="error-alert" style="background-color: var(--danger-light); color: var(--danger); padding: 8px 12px; border-radius: var(--radius-sm); font-size: 0.75rem; margin-bottom: 12px;">{{ modalError }}</div>
        
        <div class="form-group">
          <label class="form-label">Kode Wadah</label>
          <input v-model="form.code" class="form-control" placeholder="Contoh: WDA-101" :readonly="isEdit" />
        </div>

        <div class="form-group">
          <label class="form-label">Jenis Wadah</label>
          <select v-model="form.type" class="form-control">
            <option value="Rantang Stainless">Rantang Stainless</option>
            <option value="Rantang Plastik">Rantang Plastik</option>
            <option value="Box Makanan">Box Makanan</option>
          </select>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Status</label>
            <select v-model="form.status" class="form-control">
              <option value="Tersedia">Tersedia</option>
              <option value="Dipakai">Dipakai</option>
              <option value="Rusak">Rusak</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Kondisi Fisik</label>
            <select v-model="form.condition" class="form-control">
              <option value="Baik">Baik</option>
              <option value="Perlu Perbaikan">Perlu Perbaikan</option>
              <option value="Rusak">Rusak</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Keterangan / Pengguna</label>
          <input v-model="form.description" class="form-control" placeholder="Contoh: Tersedia di rak, Dipakai siswa, dsb." />
        </div>

        <div class="modal-footer">
          <button @click="showModal = false" class="btn btn-outline">Batal</button>
          <button @click="submitForm" class="btn btn-primary">Simpan</button>
        </div>
      </div>
    </div>
  </div>
</template>
