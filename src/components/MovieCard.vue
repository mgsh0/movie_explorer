<script setup lang="ts">
import { computed } from 'vue'
import type { Movie } from '@/types/movie'
import { IMAGE_BASE_URL } from '@/api/config'

const props = defineProps<{ movie: Movie }>()

const posterUrl = computed(() => {
  if (!props.movie.poster_path) return ''
  return `${IMAGE_BASE_URL}/w342${props.movie.poster_path}`
})

const year = computed(() => {
  if (!props.movie.release_date) return '—'
  return new Date(props.movie.release_date).getFullYear()
})

const rating = computed(() => {
  if (props.movie.vote_count === 0) return '—'
  return props.movie.vote_average.toFixed(1)
})
</script>

<template>
  <article class="movie-card">
    <img
      v-if="posterUrl"
      :src="posterUrl"
      loading="lazy"
      :alt="movie.title"
      class="movie-card__poster"
    />
    <div v-else class="movie-card__poster movie-card__poster--empty">
      <span>Нет постера</span>
    </div>
    <h3 class="movie-card__title">{{ movie.title }}</h3>
    <div class="movie-card__description">
      <span class="movie-card__text">{{ year }}</span>
      <span class="movie-card__text">{{ rating }}</span>
    </div>
  </article>
</template>

<style lang="css" scoped>
.movie-card {
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  box-shadow: 0px 0px 6px gray;
  overflow: hidden;
}

.movie-card__poster {
  display: block;
  width: 100%;
  aspect-ratio: 2/3;
  object-fit: cover;
}

.movie-card__poster--empty {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #2b2b2b;
  color: #888;
  font-size: 14px;
}

.movie-card__title {
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  margin: 0;
  padding: 10px 10px;
}

.movie-card__description {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 10px;
  margin-top: auto;
}

.movie-card__text {
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  margin: 0;
}
</style>
