import { notFound } from '@tanstack/react-router'

export async function tmdb<T>(
  path: string,
  params: Record<string, string> = {},
): Promise<T> {
  const token = process.env.TMDB_TOKEN
  if (!token) throw new Error('Falta TMDB_TOKEN en el archivo .env')

  const url = new URL(`https://api.themoviedb.org/3${path}`)
  url.search = new URLSearchParams({ language: 'es-ES', ...params }).toString()

  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } })
  if (res.status === 404) throw notFound()
  if (!res.ok) throw new Error(`TMDB respondió con estado ${res.status}`)

  return (await res.json()) as T
}