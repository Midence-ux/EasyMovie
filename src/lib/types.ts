export interface Movie {
  id: number
  title: string
  overview: string
  poster_path: string | null
  release_date: string
  vote_average: number
}

export interface MovieList {
  page: number
  results: Array<Movie>
  total_pages: number
}
export interface Genre {
  id: number
  name: string
}

export interface MovieDetail {
  id: number
  title: string
  tagline: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  release_date: string
  runtime: number | null
  vote_average: number
  genres: Array<Genre>
}

export interface CastMember {
  id: number
  name: string
  character: string
  profile_path: string | null
}
export interface Credits {
  id: number
  cast: Array<CastMember>
}