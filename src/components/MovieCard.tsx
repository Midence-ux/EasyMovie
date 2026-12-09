import type { Movie } from '../lib/types'

interface MovieCardProps {
  movie: Movie
}

const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500'

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <li className="overflow-hidden rounded-xl border">
      {movie.poster_path ? (
        <img
          src={`${IMAGE_BASE}${movie.poster_path}`}
          alt={movie.title}
          className="aspect-[2/3] w-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="flex aspect-[2/3] items-center justify-center opacity-60">
          Sin póster
        </div>
      )}
      <div className="p-3">
        <p className="font-semibold">{movie.title}</p>
        <p className="text-sm opacity-70">
          {movie.release_date.slice(0, 4)} · ★ {movie.vote_average.toFixed(1)}
        </p>
      </div>
    </li>
  )
}