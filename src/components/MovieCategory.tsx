import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const MovieCategory = () => {
  const { loadMovies, activeCategory } = useContext(AppContext)

  return (
    <>
      <div className="mb-6 space-x-4">
        <button
          onClick={() => loadMovies('popular')}
          className={`px-4 py-2 rounded ${
            activeCategory === 'popular'
              ? 'bg-red-600 text-white cursor-pointer'
              : 'bg-neutral-800 text-gray-400 cursor-pointer'
          }`}
        >
          Popular movies
        </button>
        <button
          onClick={() => loadMovies('topRated')}
          className={`px-4 py-2 rounded ${
            activeCategory === 'topRated'
              ? 'bg-red-600 text-white cursor-pointer'
              : 'bg-neutral-800 text-gray-400 cursor-pointer'
          }`}
        >
          Top movies
        </button>
      </div>
    </>
  )
}

export default MovieCategory
