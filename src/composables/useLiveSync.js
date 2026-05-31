import { ref, onMounted, onUnmounted } from 'vue';

/** Bar sinkronisasi data (admin/petugas) — bukan jam realtime detik. */
export function useLiveSync(intervalMs = 30000) {
  const lastSync = ref(new Date());
  const pulse = ref(false);
  let timer = null;

  const touch = () => {
    lastSync.value = new Date();
    pulse.value = true;
    setTimeout(() => {
      pulse.value = false;
    }, 600);
  };

  onMounted(() => {
    timer = setInterval(touch, intervalMs);
  });

  onUnmounted(() => {
    if (timer) clearInterval(timer);
  });

  const label = () =>
    lastSync.value.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit'
    });

  return { lastSync, pulse, touch, label };
}
