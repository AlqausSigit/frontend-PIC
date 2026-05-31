<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '@/services/api'

const guruList = ref([])

const searchQuery = ref('')
const filterKategori = ref('Semua')
const currentPage = ref(1)
const itemsPerPage = ref(10)

const showModal = ref(false)
const isEdit = ref(false)
const modalError = ref('')

const form = ref({
  id: '',
  kode: '',
  nama: '',
  kategori: 'Guru',
  status: 'Aktif'
})

const kategoriOptions = ['Guru', 'Guru Tamu / Magang']

const loadError = ref('')

const loadData = () => {
  loadError.value = ''
  try {
    if (!api.guru?.getAll) {
      loadError.value = 'Modul data guru belum ter-load. Refresh halaman (Ctrl+Shift+R).'
      guruList.value = []
      return
    }
    guruList.value = api.guru.getAll()
  } catch (e) {
    console.error(e)
    loadError.value = 'Gagal memuat data guru. Coba refresh atau kosongkan cache browser.'
    guruList.value = []
  }
}

onMounted(() => {
  loadData()
})

const stats = computed(() => {
  const all = guruList.value
  return {
    total: all.length,
    guru: all.filter((g) => g.kategori === 'Guru').length,
    tamu: all.filter((g) => g.kategori === 'Guru Tamu / Magang').length
  }
})

const filteredGuru = computed(() => {
  const query = searchQuery.value.toLowerCase().trim()
  return guruList.value.filter((g) => {
    const matchesSearch =
      !query ||
      g.kode.toLowerCase().includes(query) ||
      g.nama.toLowerCase().includes(query)
    const matchesKategori =
      filterKategori.value === 'Semua' || g.kategori === filterKategori.value
    return matchesSearch && matchesKategori
  })
})

const paginatedGuru = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  return filteredGuru.value.slice(start, start + itemsPerPage.value)
})

const totalPages = computed(() => {
  return Math.ceil(filteredGuru.value.length / itemsPerPage.value) || 1
})

const visiblePages = computed(() => {
  const total = totalPages.value
  const current = currentPage.value
  const delta = 2
  const pages = []
  for (let p = 1; p <= total; p++) {
    if (p === 1 || p === total || (p >= current - delta && p <= current + delta)) {
      pages.push(p)
    }
  }
  return pages
})

const openAddModal = () => {
  isEdit.value = false
  form.value = {
    id: '',
    kode: '',
    nama: '',
    kategori: 'Guru',
    status: 'Aktif'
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

const submitForm = () => {
  if (!form.value.kode?.trim() || !form.value.nama?.trim()) {
    modalError.value = 'Kode ruang dan nama guru wajib diisi'
    return
  }

  if (!isEdit.value) {
    const res = api.guru.create(form.value)
    if (!res.success) {
      modalError.value = res.message
      return
    }
  } else {
    const res = api.guru.update(form.value.id, form.value)
    if (res && res.success === false) {
      modalError.value = res.message
      return
    }
    if (!res) {
      modalError.value = 'Data guru tidak ditemukan'
      return
    }
  }

  showModal.value = false
  loadData()
}

const handleDelete = (id) => {
  if (confirm('Apakah Anda yakin ingin menghapus data guru ini?')) {
    api.guru.delete(id)
    loadData()
  }
}

const handleExport = () => {
  const header = 'No,Kode Ruang,Nama Guru,Kategori,Status'
  const rows = filteredGuru.value.map(
    (g, idx) => `${idx + 1},${g.kode},"${g.nama.replace(/"/g, '""')}",${g.kategori},${g.status}`
  )
  const csvContent = 'data:text/csv;charset=utf-8,' + [header, ...rows].join('\n')
  const link = document.createElement('a')
  link.setAttribute('href', encodeURI(csvContent))
  link.setAttribute('download', 'data_guru_atlas.csv')
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

const changePage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}

const onFilterChange = () => {
  currentPage.value = 1
}
</script>

<template>
  <div class="guru-view">
    <div class="page-header">
      <div>
        <h2 class="page-title">DATA GURU</h2>
        <p class="page-subtitle">Daftar guru SMK TH Pati ({{ stats.total }} orang)</p>
      </div>
      <div style="display: flex; gap: 8px;">
        <button @click="handleExport" class="btn btn-outline">
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
          <span>Export</span>
        </button>
        <button @click="openAddModal" class="btn btn-primary">
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          <span>Tambah Guru</span>
        </button>
      </div>
    </div>

    <div
      v-if="loadError"
      class="error-alert"
      style="background-color: var(--danger-light); color: var(--danger); padding: 12px 16px; border-radius: var(--radius-sm); margin-bottom: 16px;"
    >
      {{ loadError }}
    </div>

    <div class="stats-row">
      <div class="stat-chip">
        <span class="stat-label">Total</span>
        <strong>{{ stats.total }}</strong>
      </div>
      <div class="stat-chip">
        <span class="stat-label">Guru</span>
        <strong>{{ stats.guru }}</strong>
      </div>
      <div class="stat-chip stat-chip-tamu">
        <span class="stat-label">Tamu / Magang</span>
        <strong>{{ stats.tamu }}</strong>
      </div>
    </div>

    <div class="card" style="padding: 16px;">
      <div class="form-row">
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Kategori</label>
          <select v-model="filterKategori" class="form-control" @change="onFilterChange">
            <option value="Semua">Semua</option>
            <option value="Guru">Guru</option>
            <option value="Guru Tamu / Magang">Guru Tamu / Magang</option>
          </select>
        </div>
        <div class="form-group" style="margin-bottom: 0; grid-column: span 2;">
          <label class="form-label">Cari Kode / Nama</label>
          <input
            v-model="searchQuery"
            type="text"
            class="form-control"
            placeholder="Contoh: EX, Ayunda, ZD..."
            @input="onFilterChange"
          />
        </div>
      </div>
    </div>

    <div class="card" style="padding: 0; overflow: hidden;">
      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th style="width: 60px;">No</th>
              <th style="width: 90px;">Kode</th>
              <th>Nama Guru</th>
              <th style="width: 180px;">Kategori</th>
              <th style="width: 100px;">Status</th>
              <th style="width: 100px; text-align: center;">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in paginatedGuru" :key="item.id">
              <td>{{ (currentPage - 1) * itemsPerPage + index + 1 }}</td>
              <td>
                <span class="kode-badge">{{ item.kode }}</span>
              </td>
              <td style="font-weight: 600; color: var(--text-h);">{{ item.nama }}</td>
              <td>
                <span
                  class="kategori-badge"
                  :class="{ tamu: item.kategori === 'Guru Tamu / Magang' }"
                >
                  {{ item.kategori }}
                </span>
              </td>
              <td>
                <span class="status-badge">{{ item.status }}</span>
              </td>
              <td style="text-align: center;">
                <div style="display: flex; gap: 8px; justify-content: center;">
                  <button
                    @click="openEditModal(item)"
                    class="btn btn-sm btn-outline"
                    style="padding: 4px; border: none; color: var(--primary);"
                    title="Edit"
                  >
                    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                      <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                  </button>
                  <button
                    @click="handleDelete(item.id)"
                    class="btn btn-sm btn-outline"
                    style="padding: 4px; border: none; color: var(--danger);"
                    title="Hapus"
                  >
                    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none">
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredGuru.length === 0">
              <td colspan="6" style="text-align: center; color: var(--text-muted); padding: 24px;">
                Tidak ada data guru yang cocok.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="pagination">
      <span>
        Menampilkan
        {{ filteredGuru.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1 }}
        -
        {{ Math.min(filteredGuru.length, currentPage * itemsPerPage) }}
        dari {{ filteredGuru.length }} data
      </span>
      <div class="pagination-pages">
        <button @click="changePage(currentPage - 1)" :disabled="currentPage === 1" class="pagination-btn">&lt;</button>
        <button
          v-for="p in visiblePages"
          :key="p"
          @click="changePage(p)"
          class="pagination-btn"
          :class="{ active: p === currentPage }"
        >
          {{ p }}
        </button>
        <button
          @click="changePage(currentPage + 1)"
          :disabled="currentPage === totalPages"
          class="pagination-btn"
        >
          &gt;
        </button>
      </div>
    </div>

    <div v-if="showModal" class="modal-overlay">
      <div class="modal-content">
        <div class="modal-header">
          <h3 class="modal-title">{{ isEdit ? 'Edit Guru' : 'Tambah Guru' }}</h3>
          <button @click="showModal = false" class="modal-close">&times;</button>
        </div>
        <div
          v-if="modalError"
          class="error-alert"
          style="background-color: var(--danger-light); color: var(--danger); padding: 8px 12px; border-radius: var(--radius-sm); font-size: 0.75rem; margin-bottom: 12px;"
        >
          {{ modalError }}
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Kode Ruang</label>
            <input
              v-model="form.kode"
              class="form-control"
              placeholder="Contoh: EX, AA, ZD"
              :readonly="isEdit"
              style="text-transform: uppercase;"
            />
          </div>
          <div class="form-group">
            <label class="form-label">Kategori</label>
            <select v-model="form.kategori" class="form-control">
              <option v-for="k in kategoriOptions" :key="k" :value="k">{{ k }}</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Nama Guru</label>
          <input v-model="form.nama" class="form-control" placeholder="Nama lengkap beserta gelar" />
        </div>

        <div class="form-group">
          <label class="form-label">Status</label>
          <select v-model="form.status" class="form-control">
            <option>Aktif</option>
            <option>Nonaktif</option>
          </select>
        </div>

        <div class="modal-footer">
          <button @click="showModal = false" class="btn btn-outline">Batal</button>
          <button @click="submitForm" class="btn btn-primary">Simpan</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-subtitle {
  margin: 4px 0 0;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.stats-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
}

.stat-chip {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 120px;
  box-shadow: var(--shadow-sm);
}

.stat-chip-tamu {
  border-color: var(--warning);
  background: var(--warning-light);
}

.stat-label {
  font-size: 0.7rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.kode-badge {
  display: inline-block;
  font-weight: 700;
  font-size: 0.8rem;
  padding: 4px 8px;
  border-radius: 6px;
  background: var(--primary-light);
  color: var(--primary);
}

.kategori-badge {
  font-size: 0.75rem;
  padding: 4px 8px;
  border-radius: 999px;
  background: var(--success-light);
  color: var(--text);
}

.kategori-badge.tamu {
  background: var(--warning-light);
  color: var(--text-h);
}

.status-badge {
  font-size: 0.75rem;
  color: var(--success);
  font-weight: 600;
}
</style>
