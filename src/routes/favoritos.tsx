import { useSuspenseQuery } from '@tanstack/react-query'
import { Link, createFileRoute } from '@tanstack/react-router'
import MovieCard from '../components/MovieCard'
import { favoritesQuery } from '../lib/movies.queries'

export const Route = createFileRoute('/favoritos')({
  loader: async ({ context }) => {
    await context.queryClient.query(favoritesQuery)
  },
  component: FavoritesPage,
})

function FavoritesPage() {
  const { data: favorites } = useSuspenseQuery(favoritesQuery)

  return (
    <main className="page-wrap pt-10">
      <h1 className="mb-6 font-display text-4xl text-marquee">Favoritas</h1>

      {favorites.length === 0 ? (
        <p className="text-dim">
          Todavía no guardaste ninguna película. Toca el corazón de una película
          para verla aquí, o{' '}
          <Link to="/" className="nav-link">
            explora la cartelera
          </Link>
          .
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </ul>
      )}
    </main>
  )
}