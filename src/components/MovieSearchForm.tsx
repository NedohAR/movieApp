import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const MovieSearchForm = () => {
  const { handleSearch, searchQuery, setSearchQuery } = useContext(AppContext)

  return (
    <form
      className="flex items-center gap-2 mb-8 w-full justify-center max-w-xl"
      onSubmit={handleSearch}
    >
      <input
        type="search"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search movies..."
        className="w-full px-4 py-2 rounded-lg bg-neutral-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neutral-600"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition cursor-pointer"
      >
        Search
      </button>
    </form>
  )
}

export default MovieSearchForm
