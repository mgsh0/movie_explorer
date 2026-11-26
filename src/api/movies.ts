import type { MoviesResponse } from '@/types/movie'
import { request } from './client'

export function getPopularMovies(page = 1) {
  return request<MoviesResponse>('/movie/popular', { page: String(page) })
}

export function getTopRatedMovies(page = 1) {
  return request<MoviesResponse>('/movie/top_rated', { page: String(page) })
}
