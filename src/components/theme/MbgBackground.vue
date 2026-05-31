<script setup>
defineProps({
  /** auth | app | subtle */
  variant: { type: String, default: 'app' },
  dense: { type: Boolean, default: false }
})
</script>

<template>
  <div class="mbg-bg-layer" :class="[`variant-${variant}`, { dense }]" aria-hidden="true">
    <!-- Rantang / lunch box -->
    <svg class="deco deco-box deco-1" viewBox="0 0 64 64" fill="none">
      <rect x="12" y="20" width="40" height="32" rx="6" stroke="currentColor" stroke-width="2.5" />
      <path d="M20 20V14a12 12 0 0 1 24 0v6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
      <line x1="12" y1="32" x2="52" y2="32" stroke="currentColor" stroke-width="2" opacity="0.5" />
      <circle cx="32" cy="26" r="3" fill="currentColor" opacity="0.4" />
    </svg>

    <!-- Spoon -->
    <svg class="deco deco-spoon deco-2" viewBox="0 0 48 80" fill="none">
      <ellipse cx="24" cy="14" rx="14" ry="10" stroke="currentColor" stroke-width="2.5" />
      <path d="M24 24v48" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
    </svg>

    <!-- Fork -->
    <svg class="deco deco-fork deco-3" viewBox="0 0 48 80" fill="none">
      <path d="M16 8v16M24 8v16M32 8v16" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
      <path d="M24 24v48" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
    </svg>

    <!-- Plate / bowl -->
    <svg class="deco deco-plate deco-4" viewBox="0 0 80 48" fill="none">
      <ellipse cx="40" cy="28" rx="34" ry="14" stroke="currentColor" stroke-width="2.5" />
      <path d="M12 28c0-12 12.5-20 28-20s28 8 28 20" stroke="currentColor" stroke-width="2" opacity="0.6" />
    </svg>

    <!-- Steam -->
    <svg class="deco deco-steam deco-5" viewBox="0 0 60 40" fill="none">
      <path d="M15 35c0-8 4-14 4-20s-4-12-4-12M30 38c0-10 5-16 5-22s-5-14-5-14M45 35c0-8 4-14 4-20s-4-12-4-12" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" opacity="0.5" />
    </svg>

    <!-- Rice / nutrition leaf -->
    <svg class="deco deco-leaf deco-6" viewBox="0 0 48 48" fill="none">
      <path d="M8 40c20-4 32-16 36-36-18 6-30 20-36 36z" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.08" />
    </svg>

    <template v-if="!dense">
      <svg class="deco deco-box deco-7" viewBox="0 0 64 64" fill="none">
        <rect x="12" y="20" width="40" height="32" rx="6" stroke="currentColor" stroke-width="2" opacity="0.7" />
        <path d="M20 20V14a12 12 0 0 1 24 0v6" stroke="currentColor" stroke-width="2" />
      </svg>
      <svg class="deco deco-spoon deco-8" viewBox="0 0 48 80" fill="none">
        <ellipse cx="24" cy="14" rx="12" ry="8" stroke="currentColor" stroke-width="2" />
        <path d="M24 22v50" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
      </svg>
    </template>
  </div>
</template>

<style scoped>
.mbg-bg-layer {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
}

.deco {
  position: absolute;
  color: var(--space-indigo);
  opacity: 0.07;
  animation: mbg-float 18s ease-in-out infinite;
}

.variant-auth .deco {
  opacity: 0.1;
  color: var(--pearl-aqua);
}

.variant-auth .deco-2 {
  color: var(--jasmine);
}

.dark-theme .deco,
.dark-theme .mbg-bg-layer .deco {
  color: var(--pearl-aqua);
  opacity: 0.06;
}

.deco-1 { width: 88px; height: 88px; top: 8%; left: 4%; animation-delay: 0s; }
.deco-2 { width: 56px; height: 90px; top: 55%; left: 8%; animation-delay: -3s; transform: rotate(-12deg); }
.deco-3 { width: 52px; height: 86px; top: 12%; right: 10%; animation-delay: -6s; transform: rotate(8deg); }
.deco-4 { width: 100px; height: 60px; bottom: 15%; right: 6%; animation-delay: -2s; }
.deco-5 { width: 70px; height: 48px; top: 35%; left: 42%; animation-delay: -8s; }
.deco-6 { width: 64px; height: 64px; bottom: 8%; left: 35%; animation-delay: -4s; color: var(--princeton-orange); opacity: 0.06; }
.deco-7 { width: 72px; height: 72px; bottom: 25%; right: 28%; animation-delay: -10s; opacity: 0.05; }
.deco-8 { width: 44px; height: 72px; top: 68%; right: 18%; animation-delay: -5s; transform: rotate(15deg); }

.variant-subtle .deco {
  opacity: 0.04;
  transform: scale(0.85);
}

.dense .deco-5,
.dense .deco-6,
.dense .deco-7,
.dense .deco-8 {
  display: none;
}

@keyframes mbg-float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-12px) rotate(3deg); }
}

.deco-2 { animation-name: mbg-float-tilt; }
.deco-3 { animation-name: mbg-float-tilt-rev; }

@keyframes mbg-float-tilt {
  0%, 100% { transform: translateY(0) rotate(-12deg); }
  50% { transform: translateY(-10px) rotate(-8deg); }
}

@keyframes mbg-float-tilt-rev {
  0%, 100% { transform: translateY(0) rotate(8deg); }
  50% { transform: translateY(-10px) rotate(12deg); }
}
</style>
