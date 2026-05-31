import { ref } from 'vue';

export function useAnimatedCounter() {
  const display = ref({});

  const animate = (key, target, duration = 1200) => {
    const t = Number(target) || 0;
    if (t === 0) {
      display.value[key] = 0;
      return;
    }
    const increment = t / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= t) {
        display.value[key] = t;
        clearInterval(timer);
      } else {
        display.value[key] = Math.floor(current);
      }
    }, 16);
  };

  const animateMany = (entries, duration = 1200) => {
    entries.forEach(([key, val], i) => {
      setTimeout(() => animate(key, val, duration), i * 80);
    });
  };

  return { display, animate, animateMany };
}
