import { queryOptions } from '@tanstack/react-query'
import { fetchPopular, fetchMovies, fetchMovieCredits, fetchMovieDetail } from './movie.functions'
import { fetchFavorites } from './favorites.functions'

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

export const favoritesQuery = queryOptions({
  queryKey: ['favorites'],
  queryFn: () => fetchFavorites(),
})

export const movieDetailQuery = (id: number) =>
  queryOptions({
    queryKey: ['movies', 'detail', id],
    queryFn: () => fetchMovieDetail({ data: id }),
    retry: false,
  })

export const movieCreditsQuery = (id: number) =>
  queryOptions({
    queryKey: ['movies', 'credits', id],
    queryFn: () => fetchMovieCredits({ data: id }),
  })