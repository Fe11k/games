<template>
  <div :class="{ 'dark-theme': isDark }">
    <button @click="toggleTheme" class="theme-toggle">
      {{ isDark ? 'Светлая' : 'Тёмная' }}
    </button>
    <router-view />
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';

const isDark = ref(false);

// Функция переключения темы
const toggleTheme = () => {
  isDark.value = !isDark.value;
};

// Следим за изменениями темы и применяем класс
watch(isDark, (newVal) => {
  if (newVal) {
    document.documentElement.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }
}, { immediate: true });

// При загрузке проверяем сохранённую тему
onMounted(() => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    isDark.value = true;
  }
});
</script>

<style>
/* Базовые стили для светлой темы */
:root {
  --bg-primary: #ffffff;
  --bg-secondary: #f0f0f0;
  --text-primary: #333333;
  --border-color: #dddddd;
}

/* Стили для тёмной темы */
.dark {
  --bg-primary: #1a1a1a;
  --bg-secondary: #2d2d2d;
  --text-primary: #f0f0f0;
  --border-color: #444444;
}

body {
  font-family: Arial, sans-serif;
  background: var(--bg-primary);
  color: var(--text-primary);
  transition: background 0.3s ease, color 0.3s ease;
}

.theme-toggle {
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 8px 12px;
  background: var(--bg-secondary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  border-radius: 20px;
  cursor: pointer;
  z-index: 1000;
  transition: all 0.3s ease;
}
</style>