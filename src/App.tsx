import "./App.css";
import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage/HomePage";
import PageNotFound from "./pages/PageNotFound/PageNotFound";
import CategoryPage from "./pages/CategoryPage/CategoryPage";
import RecipeDetailPage from "./pages/RecipeDetailPage/RecipeDetailPage";
import FavoritesPage from "./pages/FavoritesPage/FavoritesPage";
import SearchPage from "./pages/SearchPage/SearchPage";
import { AppProviders } from "./components/AppProviders/AppProviders";
import Navbar from "./components/Navbar/Navbar";

function App() {

  
  return (
    <>
      <AppProviders>
        <Navbar/>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<PageNotFound />} />
          <Route path="/category/:category" element={<CategoryPage />} />
          <Route path="/recipe/:ID" element={<RecipeDetailPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/search/:Query" element={<SearchPage />} />
        </Routes>
      </AppProviders>
    </>
  );
}

export default App;
