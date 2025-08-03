<template>
  <div class="home">
    <h1>Список игр</h1>
    <AddGameForm />
    <GameList />
  </div>
</template>

<script setup>
import AddGameForm from "@/components/AddGameForm.vue";
import GameList from "@/components/GameList.vue";
</script>