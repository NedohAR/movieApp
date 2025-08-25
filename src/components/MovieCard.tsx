import { useNavigate } from 'react-router-dom'
import { useMovieContext } from '../context/FavoriteContext'
import type { Movie } from '../types/movies'

const MovieCard = ({ movie }: { movie: Movie }) => {
  const { addToFavorites, removeFromFavorites, isFavorite } = useMovieContext()
  const navigate = useNavigate()

  const favorite = isFavorite(movie.id)

  const toggleFavorite = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation()
    favorite ? removeFromFavorites(movie.id) : addToFavorites(movie)
  }

  return (
    <div
      onClick={() => navigate(`/movie/${movie.id}`)}
      className="relative rounded-lg overflow-hidden shadow-md group cursor-pointer transition-transform duration-300 hover:scale-105 w-full"
    >
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="w-full aspect-[2/3] object-cover"
      />

      <div
        onClick={toggleFavorite}
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
      >
        <button
          className={`text-xl transition-transform hover:scale-125 ${
            favorite ? 'text-red-500' : 'text-white'
          }`}
        >
          ♥
        </button>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-transparent to-transparent px-3 pb-3 pt-14 text-white">
        <h3 className="text-base font-semibold truncate">{movie.title}</h3>
        <p className="text-sm text-gray-300">
          {movie.release_date?.split('-')[0]}
        </p>
      </div>
    </div>
  )
}

export default MovieCard
