<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useMoviesStore } from '@/stores/movies.ts'
import MovieCard from '@/components/MovieCard.vue'

const moviesStore = useMoviesStore()
const { movies, isLoading, error } = storeToRefs(moviesStore)
const { loadMovies } = moviesStore

onMounted(loadMovies)
</script>

<template>
  <p v-if="isLoading">Загрузка...</p>
  <div v-else-if="error">
    <span>{{ error }}</span>
    <button @click="loadMovies">Попробовать снова</button>
  </div>
  <div v-else class="movie-grid">
    <MovieCard v-for="movie in movies" :key="movie.id" :movie="movie" />
  </div>
</template>

<style lang="css" scoped>
.movie-grid {
  display: grid;
  gap: 24px;
  padding: 24px;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
}
</style>
