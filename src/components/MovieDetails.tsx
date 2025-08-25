import { useEffect, useState } from 'react'
import { getMovieDetails, getMovieTrailer } from '../api/api'
import { useParams, useNavigate } from 'react-router-dom'
import type {
  MovieDetails as MovieDetailsType,
  VideosResponse,
} from '../types/movies'

const MovieDetails = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [movie, setMovie] = useState<MovieDetailsType | null>(null)
  const [trailerKey, setTrailerKey] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const detailsData = await getMovieDetails(id)
        setMovie(detailsData)
      } catch (err) {
        console.log('Error to get movie details', err)
      }
    }

    const fetchTrailer = async () => {
      try {
        const trailerData: VideosResponse = await getMovieTrailer(id)
        const trailer = trailerData.results.find(
          (video) => video.type === 'Trailer' && video.site === 'YouTube'
        )
        trailer && setTrailerKey(trailer.key)
      } catch (err) {
        console.log('Error to get movie trailer', err)
      }
    }

    fetchDetails()
    fetchTrailer()
  }, [id])

  const openModal = () => setIsModalOpen(true)
  const closeModal = () => setIsModalOpen(false)

  if (!movie) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-xl">Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white p-4 sm:p-6 lg:p-10 relative">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="w-full max-w-[300px] h-[450px] object-cover rounded-lg shadow-lg mx-auto lg:mx-0"
        />

        <div className="flex-1">
          <button
            onClick={() => navigate(-1)}
            className="mb-4 text-red-500 hover:underline"
          >
            ← Back
          </button>

          <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>
          <p className="text-gray-400 mb-2">
            Release Date: {movie.release_date}
          </p>
          <p className="text-gray-400 mb-6">
            Rating: {movie.vote_average} / 10
          </p>

          <h2 className="text-2xl font-semibold mb-2">Overview</h2>
          <p className="mb-6 leading-relaxed text-gray-200">{movie.overview}</p>

          {movie.genres?.length > 0 && (
            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">Genres</h3>
              <div className="flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-3 py-1 rounded-full bg-gray-700 text-sm"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          <p className="text-gray-400 text-sm mb-6">
            Runtime: {movie.runtime} minutes
          </p>

          {trailerKey && (
            <button
              onClick={openModal}
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg font-semibold transition"
            >
              ▶ Watch Trailer
            </button>
          )}
        </div>
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-3xl aspect-video p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-white text-2xl hover:text-red-500"
              aria-label="Close trailer modal"
            >
              ✖
            </button>
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
              title="YouTube trailer"
              frameBorder={0}
              allow="autoplay; encrypted-media"
              allowFullScreen
              className="rounded-lg w-full h-full"
            ></iframe>
          </div>
        </div>
      )}
    </div>
  )
}

export default MovieDetails
