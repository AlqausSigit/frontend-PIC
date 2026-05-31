<script setup>
defineProps({
  height: { type: String, default: '80px' },
  width: { type: String, default: '100%' },
  rounded: { type: String, default: '12px' }
})
</script>

<template>
  <div class="skeleton-block" :style="{ height, width, borderRadius: rounded }"></div>
</template>

<style scoped>
.skeleton-block {
  background: linear-gradient(
    90deg,
    var(--border) 0%,
    rgba(157, 217, 210, 0.25) 50%,
    var(--border) 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.2s ease-in-out infinite;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
</style>
