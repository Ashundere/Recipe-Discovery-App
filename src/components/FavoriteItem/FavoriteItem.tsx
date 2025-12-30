import { useContext } from "react";
import { useFetch } from "../../hooks/useFetch";
import type { FavoriteItemProps, RecipeResponse } from "../../types";
import FavoritesContext from "../../context/FavoritesContext";



export function FavoriteItem({ recipeId }: FavoriteItemProps) {

    const context = useContext(FavoritesContext)

  const { data, loading, error } = useFetch<RecipeResponse>(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`
  );

  if (loading) return <li>Loading recipe {recipeId}...</li>;
  if (error || !data?.meals) return null;

  const recipe = data.meals[0];

  return (
    <li style={{ margin: '10px 0' }}>
      <a 
        href={`/recipe/${recipe.idMeal}`}
      >
        <img 
          src={recipe.strMealThumb} 
          alt={recipe.strMeal} 
          width="50" 
          style={{ borderRadius: '4px' }}
        />
        <span>{recipe.strMeal}</span>
      </a>
      <button onClick={()=> context.removeRecipe(recipe.idMeal)}>Remove Favorite</button>
    </li>
  );
}
