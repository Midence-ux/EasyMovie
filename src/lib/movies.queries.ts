import { queryOptions } from '@tanstack/react-query'
import { fetchPopular, fetchMovies } from './movie.functions'

export const popularQuery = (page: number) =>
  queryOptions({
    queryKey: ['movies', 'popular', page],
    queryFn: () => fetchPopular({ data: page }),
    staleTime: 60_000,
  })

export interface MovieFilters {
  query?: string
  page: number
}

export const moviesQuery = (filters: MovieFilters) =>
  queryOptions({
    queryKey: ['movies', 'list', filters],
    queryFn: () => fetchMovies({ data: filters }),
  })