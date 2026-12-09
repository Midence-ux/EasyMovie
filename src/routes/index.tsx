import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import MovieCard from '../components/MovieCard'
import { popularQuery } from '../lib/movies.queries'

export const Route = createFileRoute('/')({
  loader: async ({ context }) => {
    await context.queryClient.query(popularQuery(1))
  },
  component: HomePage,
})

function HomePage() {
  const { data } = useSuspenseQuery(popularQuery(1))

  return (
    <main className="page-wrap p-6">
      <h1 className="mb-4 text-2xl font-bold">Películas populares</h1>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {data.results.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </ul>
    </main>
  )
}