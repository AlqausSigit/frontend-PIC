<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '@/services/api'
import { useToast } from '@/plugins/toast'

const toast = useToast()

const users = ref([])
const searchQuery = ref('')

// Modal state
const showModal = ref(false)
const isEdit = ref(false)
const modalError = ref('')

const form = ref({
  id: '',
  name: '',
  username: '',
  role: 'Petugas',
  phone: '',
  status: 'Aktif'
})

const loadData = async () => {
  try {
    users.value = (await api.pengguna?.getAll?.()) || []
  } catch (e) {
    console.error('[DataPengguna]', e)
    users.value = []
    toast.error('Gagal memuat data pengguna')
  }
}

onMounted(() => {
  loadData()
})

const userLabel = (u) => u?.name || u?.nama || ''

const filteredUsers = computed(() => {
  const list = Array.isArray(users.value) ? users.value : []
  if (!searchQuery.value) return list
  const query = searchQuery.value.toLowerCase()
  return list.filter((u) => {
    const name = userLabel(u).toLowerCase()
    const username = (u?.username || '').toLowerCase()
    const role = (u?.role || '').toLowerCase()
    const phone = u?.phone || ''
    return (
      name.includes(query) ||
      username.includes(query) ||
      role.includes(query) ||
      phone.includes(query)
    )
  })
})

const openAddModal = () => {
  isEdit.value = false
  form.value = {
    id: '',
    name: '',
    username: '',
    role: 'Petugas',
    phone: '',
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

const submitForm = async () => {
  if (!form.value.name || !form.value.username) {
    modalError.value = 'Nama dan Username wajib diisi'
    return
  }

  if (!isEdit.value) {
    const existing = users.value.find(u => u.username.toLowerCase() === form.value.username.toLowerCase())
    if (existing) {
      modalError.value = 'Username sudah dipakai'
      return
    }
    await api.pengguna.create(form.value)
  } else {
    await api.pengguna.update(form.value.id, form.value)
  }

  showModal.value = false
  await loadData()
}

const handleDelete = async (id) => {
  // Prevent deleting current logged-in user
  const current = api.auth.getCurrentUser()
  if (current && current.id === id) {
    toast.warning('Anda tidak bisa menghapus akun yang sedang Anda gunakan!')
    return
  }

  if (confirm('Apakah Anda yakin ingin menghapus akun pengguna ini?')) {
    await api.pengguna.delete(id)
    await loadData()
  }
}
</script>

<template>
  <div class="pengguna-view">
    <div class="page-header">
      <h2 class="page-title">DATA PENGGUNA</h2>
      <button @click="openAddModal" class="btn btn-primary">
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        <span>Tambah Pengguna</span>
      </button>
    </div>

    <!-- Search -->
    <div class="card" style="padding: 16px;">
      <div class="form-row">
        <div class="form-group" style="margin-bottom: 0; grid-column: span 3;">
          <label class="form-label">Cari Pengguna</label>
          <input v-model="searchQuery" type="text" class="form-control" placeholder="Cari nama, username, atau peran..." />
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
              <th>Nama Lengkap</th>
              <th>Username</th>
              <th>Peran (Role)</th>
              <th>No. HP</th>
              <th>Status</th>
              <th style="width: 100px; text-align: center;">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in filteredUsers" :key="item.id">
              <td>{{ index + 1 }}</td>
              <td style="font-weight: 600; color: var(--text-h);">{{ userLabel(item) }}</td>
              <td style="font-family: monospace;">{{ item.username }}</td>
              <td>{{ item.role }}</td>
              <td>{{ item.phone || '-' }}</td>
              <td>
                <span class="badge" :class="item.status === 'Aktif' ? 'badge-success' : 'badge-danger'">
                  {{ item.status }}
                </span>
              </td>
              <td style="text-align: center;">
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
            <tr v-if="filteredUsers.length === 0">
              <td colspan="7" style="text-align: center; color: var(--text-muted); padding: 24px;">Tidak ada pengguna yang cocok.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="modal-overlay">
      <div class="modal-content">
        <div class="modal-header">
          <h3 class="modal-title">{{ isEdit ? 'Edit Pengguna' : 'Tambah Pengguna' }}</h3>
          <button @click="showModal = false" class="modal-close">&times;</button>
        </div>
        <div v-if="modalError" class="error-alert" style="background-color: var(--danger-light); color: var(--danger); padding: 8px 12px; border-radius: var(--radius-sm); font-size: 0.75rem; margin-bottom: 12px;">{{ modalError }}</div>
        
        <div class="form-group">
          <label class="form-label">Nama Lengkap</label>
          <input v-model="form.name" class="form-control" placeholder="Masukkan nama lengkap" />
        </div>

        <div class="form-group">
          <label class="form-label">Username</label>
          <input v-model="form.username" class="form-control" placeholder="Username untuk login" :readonly="isEdit" />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Peran (Role)</label>
            <select v-model="form.role" class="form-control">
              <option>Administrator</option>
              <option>Petugas</option>
              <option>Guru</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Status</label>
            <select v-model="form.status" class="form-control">
              <option>Aktif</option>
              <option>Nonaktif</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Nomor WhatsApp / HP</label>
          <input v-model="form.phone" class="form-control" placeholder="Contoh: 0812XXXXXXXX" />
        </div>

        <div class="modal-footer">
          <button @click="showModal = false" class="btn btn-outline">Batal</button>
          <button @click="submitForm" class="btn btn-primary">Simpan</button>
        </div>
      </div>
    </div>
  </div>
</template>
