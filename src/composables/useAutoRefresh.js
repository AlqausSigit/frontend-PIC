import { ref, onMounted, onUnmounted } from 'vue';

/** Auto-refresh untuk admin/petugas — bukan jam realtime (itu khusus portal siswa). */
export function useAutoRefresh(callback, intervalMs = 15000) {
  const lastSync = ref(new Date());
  const isSyncing = ref(false);
  let timer = null;

  const sync = async () => {
    isSyncing.value = true;
    try {
      await callback();
      lastSync.value = new Date();
    } finally {
      isSyncing.value = false;
    }
  };

  onMounted(() => {
    timer = setInterval(sync, intervalMs);
  });

  onUnmounted(() => {
    if (timer) clearInterval(timer);
  });

  const formattedLastSync = () => {
    return lastSync.value.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return { lastSync, isSyncing, sync, formattedLastSync };
}
