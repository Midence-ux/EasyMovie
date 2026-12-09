import { queryOptions } from '@tanstack/react-query'
import { fetchPopular } from './movie.functions'

export const popularQuery = (page: number) =>
  queryOptions({
    queryKey: ['movies', 'popular', page],
    queryFn: () => fetchPopular({ data: page }),
    staleTime: 60_000,
  })