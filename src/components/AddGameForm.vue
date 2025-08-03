<template>
  <form @submit.prevent="handleSubmit" class="game-form">
    <input v-model="title" placeholder="Название" required />
    <input v-model="platform" placeholder="Платформа" required />
    <input v-model.number="rating" type="number" min="1" max="10" placeholder="Рейтинг" required />
    <button type="submit">Добавить игру</button>
  </form>
</template>

<script setup>
import { ref } from "vue";
import { useGameStore } from "@/store";

const title = ref("");
const platform = ref("");
const rating = ref(5);

const gameStore = useGameStore();

const handleSubmit = () => {
  gameStore.addGame({
    title: title.value,
    platform: platform.value,
    rating: rating.value,
  });
  // Сброс полей
  title.value = "";
  platform.value = "";
  rating.value = 5;
};
</script>

<style scoped>
.game-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
}
</style>