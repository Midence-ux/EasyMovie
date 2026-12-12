import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { setFavorite } from './favorites.functions'
import { favoritesQuery } from './movies.queries'
import type { Movie } from './types'

export function useFavorites() {
  const queryClient = useQueryClient()
  const { data: favorites = [] } = useQuery(favoritesQuery)

  const mutation = useMutation({
    mutationFn: (vars: { movie: Movie; favorite: boolean }) =>
      setFavorite({ data: vars }),

    onMutate: async ({ movie, favorite }) => {
      // 1. Evitar que una petición en curso pise el cambio optimista
      await queryClient.cancelQueries({ queryKey: favoritesQuery.queryKey })

      // 2. Guardar una copia para poder revertir
      const previous = queryClient.getQueryData(favoritesQuery.queryKey)

      // 3. Modificar el caché ya
      queryClient.setQueryData(favoritesQuery.queryKey, (old = []) =>
        favorite
          ? [movie, ...old.filter((m) => m.id !== movie.id)]
          : old.filter((m) => m.id !== movie.id),
      )

      return { previous }
    },

    onError: (_error, _vars, context) => {
      // Si falló, volver al estado anterior
      if (context?.previous) {
        queryClient.setQueryData(favoritesQuery.queryKey, context.previous)
      }
    },

    onSettled: () =>
      // Sea éxito o error, confirmar con lo que realmente tiene el servidor
      queryClient.invalidateQueries({ queryKey: favoritesQuery.queryKey }),
  })

  return {
    favorites,
    isFavorite: (id: number) => favorites.some((m) => m.id === id),
    setFavorite: (movie: Movie, favorite: boolean) =>
      mutation.mutate({ movie, favorite }),
  }
}