<script setup lang="ts">
import { ref,onMounted } from 'vue'
import { getPopularMovies } from '@/api/movies';
import type { Movie } from '@/types/movie'
import MovieCard from './components/MovieCard.vue';

const movies = ref<Movie[]>([])

onMounted(async () => {
  const data = await getPopularMovies()
  movies.value = data.results
})
</script>

<template>
  <div class="movie-grid">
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
