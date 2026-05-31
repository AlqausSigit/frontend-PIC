<template>
  <div class="auth-layout mbg-page-shell">
    <MbgBackground variant="auth" />
    <router-view />
  </div>
</template>

<script setup>
import MbgBackground from '@/components/theme/MbgBackground.vue'
</script>

<style scoped>
.auth-layout {
  min-height: 100vh;
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--mbg-gradient-soft);
  background-color: var(--floral-white, #fff8f0);
  overflow-x: hidden;
}
</style>
