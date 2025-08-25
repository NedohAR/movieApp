import { Route, Routes } from 'react-router-dom'
import Home from './screen/Home'
import Favorites from './screen/Favorites'
import NavBar from './components/NavBar'
import { MovieProvider } from './context/FavoriteContext'
import MovieDetails from './components/MovieDetails'

const App = () => {
  return (
    <MovieProvider>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </MovieProvider>
  )
}

export default App
