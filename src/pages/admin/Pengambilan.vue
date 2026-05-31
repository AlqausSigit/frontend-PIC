<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '@/services/api'

const pickups = ref([])
const siswaList = ref([])
const classFilters = ref([])

// Filters state
const filterDate = ref(new Date().toISOString().split('T')[0])
const filterClass = ref('Semua Kelas')
const filterStatus = ref('Semua Status')
const searchQuery = ref('')

// Pagination state
const currentPage = ref(1)
const itemsPerPage = ref(5)

// Modal states
const showModal = ref(false)
const isEdit = ref(false)
const modalError = ref('')
const isSubmitting = ref(false)

const form = ref({
  id: '',
  nis: '',
  wadahCode: '',
  time: '',
  petugass: ''
})

const loadData = async () => {
  pickups.value = await api.transaksi.getPickups()
  siswaList.value = await api.siswa.getAll()
  const classes = await api.kelas.getAll()
  classFilters.value = ['Semua Kelas', ...classes.map(c => c.name)]
}

onMounted(() => {
  loadData()
})

const filteredPickups = computed(() => {
  return pickups.value.filter(item => {
    // Search query matching
    const query = searchQuery.value.toLowerCase()
    const matchesSearch = 
      item.name.toLowerCase().includes(query) || 
      item.nis.includes(query) ||
      (item.petugass && item.petugass.toLowerCase().includes(query))
      
    // Class filter matching
    const matchesClass = filterClass.value === 'Semua Kelas' || item.kelas === filterClass.value
    
    // Status filter matching
    const matchesStatus = filterStatus.value === 'Semua Status' || item.status === filterStatus.value

    return matchesSearch && matchesClass && matchesStatus
  })
})

const paginatedPickups = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filteredPickups.value.slice(start, end)
})

const totalPages = computed(() => {
  return Math.ceil(filteredPickups.value.length / itemsPerPage.value) || 1
})

const openAddModal = () => {
  isEdit.value = false
  form.value = {
    id: '',
    nis: '',
    wadahCode: 'WDA-' + Math.floor(Math.random() * 900 + 100),
    time: new Date().toTimeString().slice(0, 5),
    petugass: api.auth.getCurrentUser()?.name || 'Siti Aisyah'
  }
  modalError.value = ''
  showModal.value = true
}

const submitForm = async () => {
  if (!form.value.nis) {
    modalError.value = 'NIS atau ID Siswa wajib diisi'
    return
  }
  
  isSubmitting.value = true
  
  if (isEdit.value) {
    const list = await api.transaksi.getPickups()
    const idx = list.findIndex(p => p.id === form.value.id)
    if (idx !== -1) {
      // Lookup name if NIS changed
      const student = siswaList.value.find(s => s.nis === form.value.nis || s.id === form.value.nis)
      if (student) {
        list[idx].nis = student.nis
        list[idx].name = student.name
        list[idx].kelas = student.kelas
      }
      list[idx].time = form.value.time
      list[idx].petugass = form.value.petugass
      localStorage.setItem('atlas_pengambilan', JSON.stringify(list))
      api.activity.log(api.auth.getCurrentUser()?.name || 'Siti Aisyah', 'Edit Pengambilan', `Mengubah data pengambilan MBG ID: ${form.value.id}`)
    }
    isSubmitting.value = false
    showModal.value = false
    await loadData()
  } else {
    const res = await api.transaksi.inputPengambilan(form.value)
    isSubmitting.value = false
    if (res.success) {
      showModal.value = false
      await loadData()
    } else {
      modalError.value = res.message
    }
  }
}

const openEditModal = (item) => {
  isEdit.value = true
  form.value = {
    id: item.id,
    nis: item.nis,
    wadahCode: '', // not editable inside transaction list easily
    time: item.time,
    petugass: item.petugass
  }
  modalError.value = ''
  showModal.value = true
}

const handleDelete = async (id) => {
  if (confirm('Apakah Anda yakin ingin menghapus data pengambilan ini?')) {
    const list = await api.transaksi.getPickups()
    const filtered = list.filter(p => p.id !== id)
    localStorage.setItem('atlas_pengambilan', JSON.stringify(filtered))
    api.activity.log(api.auth.getCurrentUser()?.name || 'Siti Aisyah', 'Hapus Pengambilan', `Menghapus data pengambilan ID: ${id}`)
    await loadData()
  }
}

const changePage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}
</script>

<template>
  <div class="pengambilan-view">
    <div class="page-header">
      <h2 class="page-title">PENGAMBILAN MBG</h2>
      <button @click="openAddModal" class="btn btn-primary">
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        <span>Input Pengambilan</span>
      </button>
    </div>

    <!-- Filters Card -->
    <div class="card" style="padding: 16px;">
      <div class="form-row">
        <!-- Date -->
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Tanggal</label>
          <input v-model="filterDate" type="date" class="form-control" />
        </div>
        
        <!-- Class -->
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Kelas</label>
          <select v-model="filterClass" class="form-control">
            <option v-for="c in classFilters" :key="c" :value="c">{{ c }}</option>
          </select>
        </div>

        <!-- Status -->
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Status</label>
          <select v-model="filterStatus" class="form-control">
            <option>Semua Status</option>
            <option>Sudah Mengambil</option>
            <option>Belum Mengambil</option>
          </select>
        </div>

        <!-- Search -->
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Cari Siswa</label>
          <input v-model="searchQuery" type="text" class="form-control" placeholder="Cari nama, NIS, atau petugas..." />
        </div>
      </div>
    </div>

    <!-- Table Card -->
    <div class="card" style="padding: 0; overflow: hidden;">
      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th>No</th>
              <th>Waktu</th>
              <th>NIS</th>
              <th>Nama Siswa</th>
              <th>Kelas</th>
              <th>Status</th>
              <th>Petugas</th>
              <th style="width: 100px; text-align: center;">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in paginatedPickups" :key="item.id">
              <td>{{ (currentPage - 1) * itemsPerPage + index + 1 }}</td>
              <td>{{ item.time }}</td>
              <td>{{ item.nis }}</td>
              <td style="font-weight: 600; color: var(--text-h);">{{ item.name }}</td>
              <td>{{ item.kelas }}</td>
              <td>
                <span class="badge badge-success">Sudah Mengambil</span>
              </td>
              <td>{{ item.petugass }}</td>
              <td style="text-align: center;">
                <div style="display: flex; gap: 8px; justify-content: center;">
                  <!-- Edit Button -->
                  <button @click="openEditModal(item)" class="btn btn-sm btn-outline" style="padding: 4px; border: none; color: var(--primary);">
                    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                      <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                  </button>
                  <!-- Delete Button -->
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
            <tr v-if="filteredPickups.length === 0">
              <td colspan="8" style="text-align: center; color: var(--text-muted); padding: 24px;">Tidak ada data pengambilan MBG yang cocok.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Pagination -->
    <div class="pagination">
      <span>Menampilkan {{ Math.min(filteredPickups.length, (currentPage - 1) * itemsPerPage + 1) }} - {{ Math.min(filteredPickups.length, currentPage * itemsPerPage) }} dari {{ filteredPickups.length }} data</span>
      <div class="pagination-pages">
        <button @click="changePage(currentPage - 1)" :disabled="currentPage === 1" class="pagination-btn">&lt;</button>
        <button 
          v-for="p in totalPages" 
          :key="p" 
          @click="changePage(p)"
          class="pagination-btn"
          :class="{ active: p === currentPage }"
        >
          {{ p }}
        </button>
        <button @click="changePage(currentPage + 1)" :disabled="currentPage === totalPages" class="pagination-btn">&gt;</button>
      </div>
    </div>

    <!-- Add/Edit Modal -->
    <div v-if="showModal" class="modal-overlay">
      <div class="modal-content">
        <div class="modal-header">
          <h3 class="modal-title">{{ isEdit ? 'Edit Pengambilan' : 'Input Pengambilan MBG' }}</h3>
          <button @click="showModal = false" class="modal-close">&times;</button>
        </div>
        <div v-if="modalError" class="error-alert" style="background-color: var(--danger-light); color: var(--danger); padding: 8px 12px; border-radius: var(--radius-sm); font-size: 0.75rem; margin-bottom: 12px;">{{ modalError }}</div>
        
        <div class="form-group">
          <label class="form-label">Siswa (Pilih atau Masukkan NIS/ID)</label>
          <select v-if="!isEdit" v-model="form.nis" class="form-control">
            <option value="" disabled>Pilih Siswa</option>
            <option v-for="s in siswaList" :key="s.id" :value="s.nis">{{ s.nis }} - {{ s.name }} (Kelas {{ s.kelas }})</option>
          </select>
          <input v-else v-model="form.nis" class="form-control" readonly />
        </div>

        <div v-if="!isEdit" class="form-group">
          <label class="form-label">Kode Wadah (Rantang)</label>
          <input v-model="form.wadahCode" class="form-control" placeholder="Kode Wadah" />
        </div>

        <div class="form-group">
          <label class="form-label">Waktu Ambil</label>
          <input v-model="form.time" class="form-control" type="time" />
        </div>

        <div class="form-group">
          <label class="form-label">Petugas</label>
          <input v-model="form.petugass" class="form-control" placeholder="Nama Petugas" />
        </div>

        <div class="modal-footer">
          <button @click="showModal = false" class="btn btn-outline">Batal</button>
          <button @click="submitForm" class="btn btn-primary" :disabled="isSubmitting">Simpan</button>
        </div>
      </div>
    </div>
  </div>
</template>
