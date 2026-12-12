import type { Movie } from '../lib/types'
import { Link } from '@tanstack/react-router'
import FavoriteButton from './FavoriteButton'

interface MovieCardProps {
  movie: Movie
}

const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500'

export default function MovieCard({ movie }: MovieCardProps) {
  const year = movie.release_date.slice(0, 4)

  return (
    <li className="flex flex-col transition-transform duration-200 hover:-translate-y-1">
      <Link
        to="/movie/$movieId"
        params={{ movieId: String(movie.id) }}
        className="flex flex-1 flex-col text-inherit no-underline transition-transform duration-200 hover:-translate-y-1"
      >
        <div className="overflow-hidden rounded-t-md bg-velvet">
          {movie.poster_path ? (
            <img
              src={`${IMAGE_BASE}${movie.poster_path}`}
              alt={`Póster de ${movie.title}`}
              className="aspect-[2/3] w-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="flex aspect-[2/3] items-center justify-center p-4 text-center font-display text-xl text-dim">
              {movie.title}
            </div>
          )}
        </div>

        <div className="ticket-stub flex flex-1 flex-col justify-between gap-2 rounded-b-md bg-ticket px-3 pb-3 pt-4 text-ticket-ink">
          <p className="line-clamp-2 font-semibold leading-snug">{movie.title}</p>
          <div className="flex items-center justify-between text-sm">
            <span>{year || 'Sin fecha'}</span>
            <span className="font-semibold">
              {movie.vote_average > 0
                ? `★ ${movie.vote_average.toFixed(1)}`
                : 'Sin nota'}
            </span>
          </div>
        </div>
      </Link>
      <div className="absolute right-2 top-2">
        <FavoriteButton movie={movie} />
      </div>

    </li>
  )
}