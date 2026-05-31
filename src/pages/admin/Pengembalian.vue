<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '@/services/api'

const returns = ref([])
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
  condition: 'Baik',
  time: '',
  petugass: ''
})

const loadData = async () => {
  returns.value = await api.transaksi.getReturns()
  siswaList.value = await api.siswa.getAll()
  const classes = await api.kelas.getAll()
  classFilters.value = ['Semua Kelas', ...classes.map(c => c.name)]
}

onMounted(() => {
  loadData()
})

const filteredReturns = computed(() => {
  return returns.value.filter(item => {
    const query = searchQuery.value.toLowerCase()
    const matchesSearch = 
      item.name.toLowerCase().includes(query) || 
      item.nis.includes(query) ||
      item.wadah.toLowerCase().includes(query) ||
      (item.petugass && item.petugass.toLowerCase().includes(query))
      
    const matchesClass = filterClass.value === 'Semua Kelas' || item.kelas === filterClass.value
    const matchesStatus = filterStatus.value === 'Semua Status' || item.status === filterStatus.value

    return matchesSearch && matchesClass && matchesStatus
  })
})

const paginatedReturns = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filteredReturns.value.slice(start, end)
})

const totalPages = computed(() => {
  return Math.ceil(filteredReturns.value.length / itemsPerPage.value) || 1
})

const openAddModal = () => {
  isEdit.value = false
  form.value = {
    id: '',
    nis: '',
    condition: 'Baik',
    time: new Date().toTimeString().slice(0, 5),
    petugass: api.auth.getCurrentUser()?.name || 'Siti Aisyah'
  }
  modalError.value = ''
  showModal.value = true
}

const submitForm = async () => {
  if (!form.value.nis) {
    modalError.value = 'Siswa wajib diisi'
    return
  }
  
  isSubmitting.value = true
  
  if (isEdit.value) {
    const list = await api.transaksi.getReturns()
    const idx = list.findIndex(r => r.id === form.value.id)
    if (idx !== -1) {
      const student = siswaList.value.find(s => s.nis === form.value.nis || s.id === form.value.nis)
      if (student) {
        list[idx].nis = student.nis
        list[idx].name = student.name
        list[idx].kelas = student.kelas
      }
      list[idx].time = form.value.time
      list[idx].petugass = form.value.petugass
      localStorage.setItem('atlas_pengembalian', JSON.stringify(list))
      
      // Update Container condition
      const wadahDb = await api.wadah.getAll()
      const c = wadahDb.find(w => w.code === list[idx].wadah)
      if (c) {
        c.condition = form.value.condition
        localStorage.setItem('atlas_wadah', JSON.stringify(wadahDb))
      }
      
      api.activity.log(api.auth.getCurrentUser()?.name || 'Siti Aisyah', 'Edit Pengembalian', `Mengubah data pengembalian MBG ID: ${form.value.id}`)
    }
    isSubmitting.value = false
    showModal.value = false
    await loadData()
  } else {
    const res = await api.transaksi.inputPengembalian(form.value)
    isSubmitting.value = false
    if (res.success) {
      showModal.value = false
      await loadData()
    } else {
      modalError.value = res.message
    }
  }
}

const openEditModal = async (item) => {
  isEdit.value = true
  
  const wadahList = await api.wadah.getAll()
  const wadah = wadahList.find(w => w.code === item.wadah)
  const condition = wadah ? wadah.condition : 'Baik'

  form.value = {
    id: item.id,
    nis: item.nis,
    condition: condition,
    time: item.time,
    petugass: item.petugass
  }
  modalError.value = ''
  showModal.value = true
}

const handleDelete = async (id) => {
  if (confirm('Apakah Anda yakin ingin menghapus data pengembalian ini?')) {
    const list = await api.transaksi.getReturns()
    const filtered = list.filter(r => r.id !== id)
    localStorage.setItem('atlas_pengembalian', JSON.stringify(filtered))
    api.activity.log(api.auth.getCurrentUser()?.name || 'Siti Aisyah', 'Hapus Pengembalian', `Menghapus data pengembalian ID: ${id}`)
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
  <div class="pengembalian-view">
    <div class="page-header">
      <h2 class="page-title">PENGEMBALIAN MBG</h2>
      <button @click="openAddModal" class="btn btn-primary">
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none">
          <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path>
        </svg>
        <span>Input Pengembalian</span>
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
            <option>Sudah Kembali</option>
            <option>Belum Kembali</option>
          </select>
        </div>

        <!-- Search -->
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Cari Siswa</label>
          <input v-model="searchQuery" type="text" class="form-control" placeholder="Cari nama, NIS, wadah, petugas..." />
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
              <th>Waktu Kembali</th>
              <th>NIS</th>
              <th>Nama Siswa</th>
              <th>Kelas</th>
              <th>Wadah</th>
              <th>Petugas</th>
              <th>Status</th>
              <th style="width: 100px; text-align: center;">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in paginatedReturns" :key="item.id">
              <td>{{ (currentPage - 1) * itemsPerPage + index + 1 }}</td>
              <td>{{ item.time }}</td>
              <td>{{ item.nis }}</td>
              <td style="font-weight: 600; color: var(--text-h);">{{ item.name }}</td>
              <td>{{ item.kelas }}</td>
              <td>
                <span class="badge badge-info" style="font-family: monospace;">{{ item.wadah }}</span>
              </td>
              <td>{{ item.petugass }}</td>
              <td>
                <span class="badge badge-success">Sudah Kembali</span>
              </td>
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
            <tr v-if="filteredReturns.length === 0">
              <td colspan="9" style="text-align: center; color: var(--text-muted); padding: 24px;">Tidak ada data pengembalian wadah yang cocok.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Pagination -->
    <div class="pagination">
      <span>Menampilkan {{ Math.min(filteredReturns.length, (currentPage - 1) * itemsPerPage + 1) }} - {{ Math.min(filteredReturns.length, currentPage * itemsPerPage) }} dari {{ filteredReturns.length }} data</span>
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
          <h3 class="modal-title">{{ isEdit ? 'Edit Pengembalian' : 'Input Pengembalian MBG' }}</h3>
          <button @click="showModal = false" class="modal-close">&times;</button>
        </div>
        <div v-if="modalError" class="error-alert" style="background-color: var(--danger-light); color: var(--danger); padding: 8px 12px; border-radius: var(--radius-sm); font-size: 0.75rem; margin-bottom: 12px;">{{ modalError }}</div>
        
        <div class="form-group">
          <label class="form-label">Siswa (Pilih Siswa yang Mengambil)</label>
          <select v-if="!isEdit" v-model="form.nis" class="form-control">
            <option value="" disabled>Pilih Siswa</option>
            <!-- Show students who currently hold a container -->
            <option v-for="s in siswaList.filter(x => x.status === 'Sudah Mengambil')" :key="s.id" :value="s.nis">
              {{ s.nis }} - {{ s.name }} (Kelas {{ s.kelas }} - Wadah: {{ s.wadah }})
            </option>
          </select>
          <input v-else v-model="form.nis" class="form-control" readonly />
        </div>

        <div class="form-group">
          <label class="form-label">Kondisi Rantang / Wadah</label>
          <select v-model="form.condition" class="form-control">
            <option value="Baik">Baik</option>
            <option value="Perlu Perbaikan">Perlu Perbaikan</option>
            <option value="Rusak">Rusak</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">Waktu Kembali</label>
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
