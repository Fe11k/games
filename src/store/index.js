import { defineStore } from 'pinia'

export const useGameStore = defineStore('games', {
  state: () => ({
    games: [
      { id: 1, title: 'The Witcher 3', platform: 'PC', rating: 10 },
      { id: 2, title: 'Elden Ring', platform: 'PS5', rating: 9 },
    ],
  }),
  actions: {
    addGame(game) {
      this.games.push({ ...game, id: Date.now() })
    },
  },
})