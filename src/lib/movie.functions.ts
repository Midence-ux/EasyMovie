import { createServerFn } from '@tanstack/react-start'
import { tmdb } from './tmdb.server'
import type { MovieList } from './types'

export const fetchPopular = createServerFn({ method: 'GET' })
  .validator((page: number) => page)
  .handler(({ data: page }) =>
    tmdb<MovieList>('/movie/popular', { page: String(page) }),
  )

export const fetchMovies = createServerFn({ method: 'GET' })
  .validator((input: { query?: string; page: number }) => {
    if (!Number.isInteger(input.page) || input.page < 1) {
      throw new Error('Página inválida')
    }
    return input
  })
  .handler(({ data }) =>
    data.query
      ? tmdb<MovieList>('/search/movie', {
          query: data.query,
          page: String(data.page),
        })
      : tmdb<MovieList>('/movie/popular', { page: String(data.page) }),
  )