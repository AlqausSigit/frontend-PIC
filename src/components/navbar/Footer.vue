<template>
  <footer class="app-footer">
    <div class="footer-container">
      <p class="copyright">&copy; {{ currentYear }} ATLAS - Aplikasi Tracking Layanan Asupan Siswa. All rights reserved.</p>
      <p class="version">Versi 1.0.0 (Enterprise Build)</p>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'

const currentYear = computed(() => new Date().getFullYear())
</script>

<style scoped>
.app-footer {
  background-color: #ffffff;
  border-top: 1px solid var(--border);
  padding: 16px 24px;
  margin-top: auto;
  font-size: 0.75rem;
  color: var(--text-muted);
}

.footer-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.copyright {
  margin: 0;
}

.version {
  margin: 0;
  font-weight: 500;
}
</style>
