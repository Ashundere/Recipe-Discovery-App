
import './App.css'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage/HomePage'
import PageNotFound from './pages/PageNotFound/PageNotFound'
import CategoryPage from './pages/CategoryPage/CategoryPage'
import RecipeDetailPage from './pages/RecipeDetailPage/RecipeDetailPage'
import FavoritesPage from './pages/FavoritesPage/FavoritesPage'
import SearchPage from './pages/SearchPage/SearchPage'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='*' element={<PageNotFound/>}/>
        <Route path='/category/:category' element={<CategoryPage/>}/>
        <Route path='/recipe/:ID' element={<RecipeDetailPage/>}/>
        <Route path='/favorites' element={<FavoritesPage/>}/>
        <Route path='/search/:query' element={<SearchPage/>}/>
      </Routes>
    </>
  )
}

export default App
