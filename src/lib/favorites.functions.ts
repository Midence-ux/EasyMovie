import { createServerFn } from '@tanstack/react-start'
import { setResponseHeader } from '@tanstack/react-start/server'
import { listFavorites, removeFavorite, saveFavorite } from './favorites.server'
import type { Movie } from './types'

export interface FavoriteInput {
  movie: Movie
  favorite: boolean
}

function parseFavoriteInput(input: unknown): FavoriteInput {
  if (typeof input !== 'object' || input === null) {
    throw new Error('Datos inválidos')
  }
  const data = input as Record<string, unknown>
  const raw = data.movie

  if (typeof raw !== 'object' || raw === null) {
    throw new Error('Película inválida')
  }
  const m = raw as Record<string, unknown>

  if (typeof m.id !== 'number' || !Number.isInteger(m.id) || m.id < 1) {
    throw new Error('Id de película inválido')
  }
  if (typeof m.title !== 'string' || m.title === '') {
    throw new Error('Título inválido')
  }
  if (typeof data.favorite !== 'boolean') {
    throw new Error('Estado inválido')
  }

  return {
    favorite: data.favorite,
    movie: {
      id: m.id,
      title: m.title,
      overview: typeof m.overview === 'string' ? m.overview : '',
      poster_path: typeof m.poster_path === 'string' ? m.poster_path : null,
      release_date: typeof m.release_date === 'string' ? m.release_date : '',
      vote_average: typeof m.vote_average === 'number' ? m.vote_average : 0,
    },
  }
}

export const fetchFavorites = createServerFn({ method: 'GET' }).handler(() => {
  setResponseHeader('Cache-Control', 'no-store')
  return listFavorites()
})

export const setFavorite = createServerFn({ method: 'POST' })
  .validator(parseFavoriteInput)
  .handler(({ data }) => {
    if (data.favorite) {
      saveFavorite(data.movie)
    } else {
      removeFavorite(data.movie.id)
    }
    return data.movie.id
  })