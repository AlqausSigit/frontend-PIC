import { ref } from 'vue';

const toasts = ref([]);

export const useToast = () => {
  const add = (message, type = 'info', duration = 4000) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    toasts.value.push({ id, message, type });
    setTimeout(() => {
      remove(id);
    }, duration);
  };

  const remove = (id) => {
    toasts.value = toasts.value.filter(t => t.id !== id);
  };

  return {
    toasts,
    success: (msg, dur) => add(msg, 'success', dur),
    error: (msg, dur) => add(msg, 'danger', dur),
    warning: (msg, dur) => add(msg, 'warning', dur),
    info: (msg, dur) => add(msg, 'info', dur),
    remove
  };
};

export default {
  install(app) {
    app.config.globalProperties.$toast = useToast();
  }
};
