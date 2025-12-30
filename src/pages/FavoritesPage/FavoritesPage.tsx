import { useContext } from "react"
import FavoritesContext from "../../context/FavoritesContext"
import { FavoriteItem } from "../../components/FavoriteItem/FavoriteItem";
import { useNavigate } from "react-router-dom";
export default function FavoritesPage() {
  const context = useContext(FavoritesContext);
  const navigate = useNavigate()

  if (!context || context.favoriteRecipes.length === 0) {
    return (
      <div>
        <h1>Favorites Page</h1>
        <p>You haven't added any favorites yet!</p>
        <button onClick={()=> navigate(-1)}>Return</button>
      </div>
    );
  }

  console.log(context.favoriteRecipes)

  return (
    <div>
      <h1>Favorites Page</h1>
      <button onClick={()=> navigate(-1)}>Return</button>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {context.favoriteRecipes.map((id) => (
          <FavoriteItem key={id} recipeId={id} />
        ))}
      </ul>
    </div>
  );
}
