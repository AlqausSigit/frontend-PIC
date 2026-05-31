<script setup>
import { useLiveSync } from '@/composables/useLiveSync'

const { pulse, label, touch } = useLiveSync(30000)

defineExpose({ touch })
</script>

<template>
  <div class="live-sync-bar" :class="{ pulse }">
    <span class="sync-dot"></span>
    <span class="sync-text">
      Data live · terakhir sinkron <strong>{{ label() }}</strong>
    </span>
    <span class="sync-hint">Auto-refresh aktif</span>
  </div>
</template>

<style scoped>
.live-sync-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  margin-bottom: 16px;
  border-radius: var(--radius-sm);
  background: linear-gradient(90deg, rgba(157, 217, 210, 0.12), rgba(57, 47, 90, 0.04));
  border: 1px solid var(--border);
  font-size: 0.75rem;
  color: var(--text-muted);
  transition: box-shadow 0.3s ease;
}

.live-sync-bar.pulse {
  box-shadow: 0 0 0 2px rgba(157, 217, 210, 0.35);
}

.sync-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #9dd9d2;
  box-shadow: 0 0 8px #9dd9d2;
  animation: blink 2s infinite;
}

.sync-text strong {
  color: var(--text-h);
  font-weight: 600;
}

.sync-hint {
  margin-left: auto;
  font-size: 0.68rem;
  opacity: 0.85;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

@media (max-width: 640px) {
  .sync-hint { display: none; }
}
</style>
