import { useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { getPopularMovies, getTopRatedMovies, searchMovies } from '../api/api'
import MovieList from '../components/MovieList'
import MovieSearchForm from '../components/MovieSearchForm'
import MovieCategory from '../components/MovieCategory'
import type { Movie } from '../types/movies'

const Home = () => {
  const [movies, setMovies] = useState<Movie[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<
    'popular' | 'topRated' | 'search'
  >('popular')

  const loadMovies = async (category: 'popular' | 'topRated') => {
    try {
      if (category === 'popular') {
        const popularMovies = await getPopularMovies()
        setMovies(popularMovies)
      } else if (category === 'topRated') {
        const topRatedMovies = await getTopRatedMovies()
        setMovies(topRatedMovies)
      }
      setActiveCategory(category)
    } catch (err) {
      console.log('Error to get movies', err)
    }
  }

  useEffect(() => {
    loadMovies('popular')
  }, [])

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    try {
      const searchedMovies = await searchMovies(searchQuery)
      setMovies(searchedMovies)
      setActiveCategory('search')
    } catch (err) {
      console.log('Error to search movies', err)
    }
  }

  return (
    <AppContext.Provider
      value={{
        movies,
        handleSearch,
        searchQuery,
        setSearchQuery,
        loadMovies,
        activeCategory,
      }}
    >
      <div className="bg-black min-h-screen p-6 flex flex-col items-center">
        <MovieCategory />
        <MovieSearchForm />
        <MovieList />
      </div>
    </AppContext.Provider>
  )
}

export default Home
