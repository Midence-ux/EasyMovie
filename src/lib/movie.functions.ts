import { createServerFn } from '@tanstack/react-start'
import { tmdb } from './tmdb.server'
import type { MovieList } from './types'

export const fetchPopular = createServerFn({ method: 'GET' })
  .validator((page: number) => page)
  .handler(({ data: page }) =>
    tmdb<MovieList>('/movie/popular', { page: String(page) }),
  )