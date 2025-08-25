import type {
  Movie,
  MovieDetails,
  PagedResponse,
  VideosResponse,
} from '../types/movies'

const API_KEY = 'c51685133107a074e89e17715b13e422'
const BASE_URL = 'https://api.themoviedb.org/3'

export const getPopularMovies = async (): Promise<Movie[]> => {
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`)
  const data: PagedResponse<Movie> = await response.json()
  return data.results
}

export const getTopRatedMovies = async (): Promise<Movie[]> => {
  const response = await fetch(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}`)
  const data: PagedResponse<Movie> = await response.json()
  return data.results
}

export const searchMovies = async (query: string): Promise<Movie[]> => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}`
  )
  const data: PagedResponse<Movie> = await response.json()
  return data.results
}

export const getMovieDetails = async (
  id: string | number | undefined
): Promise<MovieDetails> => {
  const response = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`)
  const data: MovieDetails = await response.json()
  return data
}

export const getMovieTrailer = async (
  id: string | number | undefined
): Promise<VideosResponse> => {
  const response = await fetch(
    `${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}`
  )
  const data: VideosResponse = await response.json()
  return data
}

export const getMoviesByCategory = async (
  category: string
): Promise<Movie[]> => {
  const res = await fetch(`${BASE_URL}/movie/${category}?api_key=${API_KEY}`)
  const data: PagedResponse<Movie> = await res.json()
  return data.results
}
