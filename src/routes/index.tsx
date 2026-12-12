import { useEffect, useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import MovieCard from '../components/MovieCard'
import { moviesQuery } from '../lib/movies.queries'
import { useDebouncedValue } from '../lib/useDebouncedValue'

interface HomeSearch {
  query?: string
  page?: number
}

function validateSearch(search: Record<string, unknown>): HomeSearch {
  const text = search.query
  const page = search.page

  return {
    query: text === undefined || text === '' ? undefined : String(text),
    page:
      typeof page === 'number' && Number.isInteger(page) && page > 1
        ? page
        : undefined,
  }
}

export const Route = createFileRoute('/')({
  validateSearch,
  component: HomePage,
})

function HomePage() {
  const { query, page = 1 } = Route.useSearch()
  const navigate = Route.useNavigate()

  const [text, setText] = useState(query ?? '')
  const debouncedText = useDebouncedValue(text, 400)

  useEffect(() => {
    const next = debouncedText.trim() || undefined
    if (next !== query) {
      void navigate({ search: { query: next, page: undefined }, replace: true })
    }
    // Solo reaccionamos cuando cambia el texto escrito, no cuando cambia la URL
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedText])

  const { data, isPending, isFetching, isError, error } = useQuery({
    ...moviesQuery({ query, page }),
    placeholderData: keepPreviousData,
  })

  function goToPage(next: number) {
    void navigate({ search: (prev) => ({ ...prev, page: next > 1 ? next : undefined }) })
  }

  return (
    <main className="page-wrap pt-10">
      <h1 className="mb-6 font-display text-4xl leading-tight text-marquee">
        {query ? `Resultados para “${query}”` : 'En cartelera'}
      </h1>

      <input
        type="search"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Buscar por título"
        aria-label="Buscar películas"
        className="search-input mb-8"
      />

      {isPending ? (
        <p className="text-dim">Buscando películas…</p>
      ) : isError ? (
        <p className="text-alert">
          {error instanceof Error ? error.message : 'Error inesperado'}. Recarga
          la página para intentarlo de nuevo.
        </p>
      ) : data.results.length === 0 ? (
        <p className="text-dim">
          No hay películas que coincidan con “{query}”. Prueba con otro título.
        </p>
      ) : (
        <>
          <ul
            className={`grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 ${isFetching ? 'opacity-60' : ''
              }`}
          >
            {data.results.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </ul>

          <div className="mt-10 flex items-center gap-4">
            <button
              type="button"
              className="btn"
              disabled={page <= 1}
              onClick={() => goToPage(page - 1)}
            >
              Anterior
            </button>
            <span className="text-dim">
              Página {page} de {Math.min(data.total_pages, 500)}
            </span>
            <button
              type="button"
              className="btn"
              disabled={page >= Math.min(data.total_pages, 500)}
              onClick={() => goToPage(page + 1)}
            >
              Siguiente
            </button>
          </div>
        </>
      )}
    </main>
  )
}