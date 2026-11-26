import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getPopularMovies } from '@/api/movies'
import type { Movie } from '@/types/movie'

export const useMoviesStore = defineStore('movies', () => {
  const movies = ref<Movie[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  async function loadMovies() {
    isLoading.value = true
    error.value = null

    try {
      const data = await getPopularMovies()
      movies.value = data.results
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Неизвестная ошибка'
    } finally {
      isLoading.value = false
    }
  }

  return { movies, isLoading, error, loadMovies }
})
