export interface Movie {
  id: number
  title: string
  adult: boolean
  backdrop_path: string | null
  original_language: string
  original_title: string
  overview: string
  popularity: number
  poster_path: string | null
  release_date: string
  softcore: boolean
  video: boolean
  vote_average: number
  vote_count: number
  genre_ids: number[]
}

export interface MoviesResponse {
  page: number
  results: Movie[]
  total_pages: number
  total_results: number
}
