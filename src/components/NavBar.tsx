import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <nav className="bg-black px-6 py-4 flex items-center justify-between shadow-md">
      <div>
        <Link to="/" className="text-3xl font-bold text-red-600">
          Movies
        </Link>
      </div>
      <div className="space-x-6 text-white text-lg font-medium">
        <Link to="/" className="hover:text-red-500 transition duration-200">
          Home
        </Link>
        <Link
          to="/favorites"
          className="hover:text-red-500 transition duration-200"
        >
          Favorites
        </Link>
      </div>
    </nav>
  )
}

export default NavBar
