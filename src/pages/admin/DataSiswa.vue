<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '@/services/api'
import { useToast } from '@/plugins/toast'

const toast = useToast()

const siswa = ref([])
const classList = ref([])
const classFilters = ref([])

// Filters state
const searchQuery = ref('')
const filterClass = ref('Semua Kelas')

// Pagination state
const currentPage = ref(1)
const itemsPerPage = ref(5)

// Modal states
const showModal = ref(false)
const isEdit = ref(false)
const modalError = ref('')

const form = ref({
  id: '',
  nis: '',
  name: '',
  kelas: '',
  gender: 'Laki-laki',
  phone: ''
})

const loadData = async () => {
  siswa.value = await api.siswa.getAll()
  classList.value = await api.kelas.getAll()
  classFilters.value = ['Semua Kelas', ...classList.value.map(c => c.name)]
}

onMounted(() => {
  loadData()
})

const filteredSiswa = computed(() => {
  return siswa.value.filter(s => {
    const query = searchQuery.value.toLowerCase()
    const matchesSearch = 
      s.name.toLowerCase().includes(query) || 
      s.nis.includes(query) ||
      (s.phone && s.phone.includes(query))
      
    const matchesClass = filterClass.value === 'Semua Kelas' || s.kelas === filterClass.value

    return matchesSearch && matchesClass
  })
})

const paginatedSiswa = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filteredSiswa.value.slice(start, end)
})

const totalPages = computed(() => {
  return Math.ceil(filteredSiswa.value.length / itemsPerPage.value) || 1
})

const openAddModal = () => {
  isEdit.value = false
  form.value = {
    id: '',
    nis: '',
    name: '',
    kelas: classList.value[0]?.name || '7A',
    gender: 'Laki-laki',
    phone: ''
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
  if (!form.value.nis || !form.value.name) {
    modalError.value = 'NIS dan Nama Siswa wajib diisi'
    return
  }
  
  if (!isEdit.value) {
    const existing = siswa.value.find(s => s.nis === form.value.nis)
    if (existing) {
      modalError.value = 'NIS sudah terdaftar'
      return
    }
    await api.siswa.create(form.value)
  } else {
    await api.siswa.update(form.value.id, form.value)
  }
  
  showModal.value = false
  await loadData()
}

const handleDelete = async (id) => {
  if (confirm('Apakah Anda yakin ingin menghapus siswa ini?')) {
    await api.siswa.delete(id)
    await loadData()
  }
}

const handleImport = () => {
  toast.info('Fitur Import: pilih file Excel (.xlsx) atau CSV.')
}

const handleExport = () => {
  toast.success('Export data siswa berhasil diunduh.')
  // Mock file download trigger
  const csvContent = "data:text/csv;charset=utf-8," 
    + ["No,NIS,Nama Siswa,Kelas,Jenis Kelamin,No HP"].join(",") + "\n"
    + siswa.value.map((s, idx) => `${idx+1},${s.nis},${s.name},${s.kelas},${s.gender},${s.phone || '-'}`).join("\n")
  const encodedUri = encodeURI(csvContent)
  const link = document.createElement("a")
  link.setAttribute("href", encodedUri)
  link.setAttribute("download", "data_siswa_atlas.csv")
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

const changePage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}

const isSiswa = computed(() => {
  const user = api.auth.getCurrentUser()
  return user ? user.role_raw === 'siswa' : false
})
</script>

<template>
  <div class="siswa-view">
    <div class="page-header">
      <h2 class="page-title">DATA SISWA</h2>
      <div style="display: flex; gap: 8px;">
        <button v-if="!isSiswa" @click="handleImport" class="btn btn-outline">
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="17 8 12 3 7 8"></polyline>
            <line x1="12" y1="3" x2="12" y2="15"></line>
          </svg>
          <span>Import</span>
        </button>
        <button @click="handleExport" class="btn btn-outline">
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
          <span>Export</span>
        </button>
        <button v-if="!isSiswa" @click="openAddModal" class="btn btn-primary">
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          <span>Tambah Siswa</span>
        </button>
      </div>
    </div>

    <!-- Filters -->
    <div class="card" style="padding: 16px;">
      <div class="form-row">
        <!-- Class filter -->
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Kelas</label>
          <select v-model="filterClass" class="form-control">
            <option v-for="c in classFilters" :key="c" :value="c">{{ c }}</option>
          </select>
        </div>
        
        <!-- Search query -->
        <div class="form-group" style="margin-bottom: 0; grid-column: span 2;">
          <label class="form-label">Cari Nama / NIS</label>
          <input v-model="searchQuery" type="text" class="form-control" placeholder="Ketik nama atau NIS siswa..." />
        </div>
      </div>
    </div>

    <!-- Data Table -->
    <div class="card" style="padding: 0; overflow: hidden;">
      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th style="width: 60px;">No</th>
              <th>NIS</th>
              <th>Nama Siswa</th>
              <th>Kelas</th>
              <th>Jenis Kelamin</th>
              <th>No. HP</th>
              <th v-if="!isSiswa" style="width: 100px; text-align: center;">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in paginatedSiswa" :key="item.id">
              <td>{{ (currentPage - 1) * itemsPerPage + index + 1 }}</td>
              <td>{{ item.nis }}</td>
              <td style="font-weight: 600; color: var(--text-h);">{{ item.name }}</td>
              <td>{{ item.kelas }}</td>
              <td>{{ item.gender }}</td>
              <td>{{ item.phone || '-' }}</td>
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
            <tr v-if="filteredSiswa.length === 0">
              <td :colspan="isSiswa ? 6 : 7" style="text-align: center; color: var(--text-muted); padding: 24px;">Tidak ada data siswa yang cocok.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Pagination -->
    <div class="pagination">
      <span>Menampilkan {{ Math.min(filteredSiswa.length, (currentPage - 1) * itemsPerPage + 1) }} - {{ Math.min(filteredSiswa.length, currentPage * itemsPerPage) }} dari {{ filteredSiswa.length }} data</span>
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
          <h3 class="modal-title">{{ isEdit ? 'Edit Siswa' : 'Tambah Siswa' }}</h3>
          <button @click="showModal = false" class="modal-close">&times;</button>
        </div>
        <div v-if="modalError" class="error-alert" style="background-color: var(--danger-light); color: var(--danger); padding: 8px 12px; border-radius: var(--radius-sm); font-size: 0.75rem; margin-bottom: 12px;">{{ modalError }}</div>
        
        <div class="form-group">
          <label class="form-label">NIS (Nomor Induk Siswa)</label>
          <input v-model="form.nis" class="form-control" placeholder="Contoh: 2201010011" :readonly="isEdit" />
        </div>

        <div class="form-group">
          <label class="form-label">Nama Siswa</label>
          <input v-model="form.name" class="form-control" placeholder="Masukkan Nama Lengkap" />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Kelas</label>
            <select v-model="form.kelas" class="form-control">
              <option v-for="c in classList" :key="c.id" :value="c.name">{{ c.name }}</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Jenis Kelamin</label>
            <select v-model="form.gender" class="form-control">
              <option>Laki-laki</option>
              <option>Perempuan</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">No. HP (Orang Tua / Siswa)</label>
          <input v-model="form.phone" class="form-control" placeholder="Contoh: 08123456789" />
        </div>

        <div class="modal-footer">
          <button @click="showModal = false" class="btn btn-outline">Batal</button>
          <button @click="submitForm" class="btn btn-primary">Simpan</button>
        </div>
      </div>
    </div>
  </div>
</template>
