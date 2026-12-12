import { useSuspenseQuery } from '@tanstack/react-query'
import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { movieCreditsQuery, movieDetailQuery } from '../../lib/movies.queries'
import { useFavorites } from '../../lib/useFavorites'

const IMAGE_BASE = 'https://image.tmdb.org/t/p'

function parseId(raw: string): number {
  const id = Number(raw)
  if (!Number.isInteger(id) || id < 1) throw notFound()
  return id
}

function formatRuntime(minutes: number | null): string | null {
  if (!minutes) return null
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return hours > 0 ? `${hours} h ${rest} min` : `${rest} min`
}

export const Route = createFileRoute('/movie/$movieId')({
  loader: async ({ params, context }) => {
    const id = parseId(params.movieId)
    await Promise.all([
      context.queryClient.query(movieDetailQuery(id)),
      context.queryClient.query(movieCreditsQuery(id)),
    ])
    return { id }
  },
  notFoundComponent: () => (
    <main className="page-wrap pt-10">
      <h1 className="mb-4 font-display text-3xl text-marquee">
        No encontramos esa película
      </h1>
      <Link to="/" className="nav-link">
        Volver a la cartelera
      </Link>
    </main>
  ),
  component: MovieDetailPage,
})

function MovieDetailPage() {
  const { id } = Route.useLoaderData()
  const { data: movie } = useSuspenseQuery(movieDetailQuery(id))
  const { data: credits } = useSuspenseQuery(movieCreditsQuery(id))
  const { isFavorite, setFavorite } = useFavorites()
  const active = isFavorite(movie.id)

  const year = movie.release_date.slice(0, 4)
  const runtime = formatRuntime(movie.runtime)
  const cast = credits.cast.slice(0, 12)

  return (
    <main className="pb-8">
      <div className="page-wrap pt-6">
        <Link to="/" className="nav-link">
          Volver a la cartelera
        </Link>
      </div>

      <div className="relative mt-4 h-72 overflow-hidden bg-velvet sm:h-96">
        {movie.backdrop_path && (
          <img
            src={`${IMAGE_BASE}/w1280${movie.backdrop_path}`}
            alt=""
            className="h-full w-full object-cover"
          />
        )}
        <div className="backdrop-fade absolute inset-0" />
      </div>

      <div className="page-wrap relative -mt-32 flex flex-col gap-8 sm:flex-row">
        {movie.poster_path ? (
          <img
            src={`${IMAGE_BASE}/w500${movie.poster_path}`}
            alt={`Póster de ${movie.title}`}
            className="w-48 shrink-0 self-start rounded-md shadow-lg"
          />
        ) : (
          <div className="flex aspect-[2/3] w-48 shrink-0 items-center justify-center self-start rounded-md bg-velvet p-4 text-center font-display text-dim">
            {movie.title}
          </div>
        )}

        <div className="flex flex-col gap-4 sm:pt-32">
          <h1 className="font-display text-4xl leading-tight text-marquee">
            {movie.title}
          </h1>

          {movie.tagline && <p className="italic text-dim">{movie.tagline}</p>}

          <div className="flex flex-wrap gap-x-6 gap-y-1 text-dim">
            {year && <span>{year}</span>}
            {runtime && <span>{runtime}</span>}
            {movie.vote_average > 0 && (
              <span>★ {movie.vote_average.toFixed(1)}</span>
            )}
          </div>

          {movie.genres.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {movie.genres.map((genre) => (
                <li
                  key={genre.id}
                  className="rounded-full border border-brass/50 px-3 py-1 text-sm"
                >
                  {genre.name}
                </li>
              ))}
            </ul>
          )}

          <button
            type="button"
            className="btn self-start"
            aria-pressed={active}
            onClick={() => setFavorite(movie, !active)}
          >
            {active ? 'Quitar de favoritas' : 'Agregar a favoritas'}
          </button>

          <p className="max-w-prose leading-relaxed">
            {movie.overview || 'Esta película todavía no tiene sinopsis en español.'}
          </p>
        </div>
      </div>

      <section className="page-wrap mt-12">
        <h2 className="mb-4 font-display text-2xl text-marquee">Reparto</h2>
        {cast.length === 0 ? (
          <p className="text-dim">No hay reparto registrado para esta película.</p>
        ) : (
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
            {cast.map((person) => (
              <li key={person.id}>
                {person.profile_path ? (
                  <img
                    src={`${IMAGE_BASE}/w185${person.profile_path}`}
                    alt={person.name}
                    loading="lazy"
                    className="mb-2 aspect-[2/3] w-full rounded-md object-cover"
                  />
                ) : (
                  <div className="mb-2 flex aspect-[2/3] w-full items-center justify-center rounded-md bg-velvet text-dim">
                    Sin foto
                  </div>
                )}
                <p className="font-semibold leading-snug">{person.name}</p>
                <p className="text-sm text-dim">{person.character}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}