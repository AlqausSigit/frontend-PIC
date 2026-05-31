<template>
  <div class="loading-container">
    <div class="loading-spinner"></div>
    <p v-if="text" class="loading-text">{{ text }}</p>
  </div>
</template>
<script setup>
defineProps({ text: { type: String, default: '' } })
</script>
<style scoped>
.loading-container { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 40px; gap: 12px; }
.loading-spinner { width: 32px; height: 32px; border: 3px solid var(--border); border-radius: 50%; border-top-color: var(--primary); animation: spin 0.8s linear infinite; }
.loading-text { font-size: 0.85rem; color: var(--text-muted); }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
