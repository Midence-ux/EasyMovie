import { useFavorites } from '../lib/useFavorites'
import type { Movie } from '../lib/types'

interface FavoriteButtonProps {
  movie: Movie
}

export default function FavoriteButton({ movie }: FavoriteButtonProps) {
  const { isFavorite, setFavorite } = useFavorites()
  const active = isFavorite(movie.id)

  return (
    <button
      type="button"
      className="favorite-btn"
      aria-pressed={active}
      aria-label={
        active
          ? `Quitar ${movie.title} de favoritas`
          : `Agregar ${movie.title} a favoritas`
      }
      onClick={() => setFavorite(movie, !active)}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill={active ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}