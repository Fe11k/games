<template>
  <div>
    <div class="filter-controls">
      <label>
        Минимальный рейтинг:
        <input 
          type="range" 
          v-model="minRating" 
          min="1" 
          max="10" 
          step="1"
        >
        {{ minRating }}+
      </label>
    </div>

    <ul class="game-list">
      <li 
        v-for="game in filteredGames" 
        :key="game.id" 
        class="game-item"
      >
        <span>{{ game.title }}</span>
        <span>({{ game.platform }})</span>
        <span>⭐ {{ game.rating }}/10</span>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { useGameStore } from "@/store";
import { computed, ref } from "vue";

// 1. Явное объявление реактивных переменных
const minRating = ref(5);

// 2. Получаем хранилище
const gameStore = useGameStore();

// 3. Вычисляемое свойство с проверкой
const filteredGames = computed(() => {
  return gameStore.games?.filter(game => game.rating >= minRating.value) || [];
});
</script>

<style scoped>
/* Стили остаются без изменений */
.filter-controls {
  margin-bottom: 20px;
  padding: 10px;
  background: var(--bg-secondary);
  border-radius: 8px;
}

.game-list {
  list-style: none;
  padding: 0;
}

.game-item {
  margin: 10px 0;
  padding: 10px;
  background: var(--bg-primary);
  border-radius: 8px;
  transition: all 0.3s;
}
</style>