import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import MovieCard from './MovieCard'
import type { Movie } from '../types/movies'

const MovieList = () => {
  const { movies } = useContext(AppContext)

  const movieList = movies as Movie[]

  return (
    <>
      {movieList.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
          {movieList.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="text-center text-white mt-20">
          <h1 className="text-3xl font-semibold mb-2">Movie not found</h1>
          <p className="text-gray-400">Try searching for something else.</p>
        </div>
      )}
    </>
  )
}

export default MovieList
