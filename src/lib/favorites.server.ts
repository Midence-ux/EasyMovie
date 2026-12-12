import type { Movie } from './types'

const favorites = new Map<number, Movie>()

// La más reciente primero
export function listFavorites(): Array<Movie> {
  return Array.from(favorites.values()).reverse()
}

export function saveFavorite(movie: Movie): void {
  favorites.delete(movie.id)
  favorites.set(movie.id, movie)
}

export function removeFavorite(id: number): void {
  favorites.delete(id)
}