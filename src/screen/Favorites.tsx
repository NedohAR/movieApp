import MovieCard from '../components/MovieCard'
import { useMovieContext } from '../context/FavoriteContext'

function Favorites() {
  const { favorites, removeAllFavorites } = useMovieContext()

  if (favorites && favorites.length > 0) {
    return (
      <div className="bg-black min-h-screen p-6 flex flex-col items-center">
        <h2 className="text-3xl text-white font-bold mb-6 text-center">
          Your Favorites
        </h2>
        <button
          className="mb-5 px-4 py-2 text-white bg-red-600 hover:bg-red-700 rounded-md transition"
          onClick={removeAllFavorites}
        >
          Delete All
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-black min-h-screen p-6 flex flex-col items-center justify-center text-center">
      <h2 className="text-3xl text-white font-bold mb-4">
        No Favorite Movies Yet
      </h2>
      <p className="text-gray-400 max-w-md">
        Start adding movies to your favorites and they will appear here!
      </p>
    </div>
  )
}

export default Favorites
