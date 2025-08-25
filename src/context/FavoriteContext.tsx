import {
  createContext,
  useState,
  useContext,
  useEffect,
  type ReactNode,
} from 'react'
import type { Movie } from '../types/movies'

interface MovieContextValue {
  favorites: Movie[]
  addToFavorites: (movie: Movie) => void
  removeFromFavorites: (movieId: number) => void
  removeAllFavorites: () => void
  isFavorite: (movieId: number) => boolean
}

const defaultValue: MovieContextValue = {
  favorites: [],
  addToFavorites: () => {},
  removeFromFavorites: () => {},
  removeAllFavorites: () => {},
  isFavorite: () => false,
}

export const MovieContext = createContext<MovieContextValue>(defaultValue)

export const useMovieContext = () => useContext(MovieContext)

export const MovieProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<Movie[]>(() => {
    try {
      const favMovies = localStorage.getItem('favorites')
      return favMovies ? (JSON.parse(favMovies) as Movie[]) : []
    } catch (err) {
      console.log('Error get favorites movies', err)
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('favorites', JSON.stringify(favorites))
    } catch (err) {
      console.log('Error to add favorite movies', err)
    }
  }, [favorites])

  const addToFavorites = (movie: Movie) => {
    setFavorites((prev) => {
      if (prev.some((m) => m.id === movie.id)) return prev
      return [...prev, movie]
    })
  }

  const removeFromFavorites = (movieId: number) => {
    setFavorites((prev) => prev.filter((movie) => movie.id !== movieId))
  }

  const removeAllFavorites = () => {
    setFavorites([])
  }

  const isFavorite = (movieId: number) => {
    return favorites.some((movie) => movie.id === movieId)
  }

  const value: MovieContextValue = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    removeAllFavorites,
    isFavorite,
  }

  return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>
}
