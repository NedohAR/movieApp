import { createContext } from 'react'

export interface AppContextValue {
  movies: unknown[]
  handleSearch: (e: React.FormEvent<HTMLFormElement>) => Promise<void>
  searchQuery: string
  setSearchQuery: (value: string) => void
  loadMovies: (category: 'popular' | 'topRated') => Promise<void>
  activeCategory: 'popular' | 'topRated' | 'search'
}

export const AppContext = createContext<AppContextValue>({
  movies: [],
  handleSearch: async () => {},
  searchQuery: '',
  setSearchQuery: () => {},
  loadMovies: async () => {},
  activeCategory: 'popular',
})
