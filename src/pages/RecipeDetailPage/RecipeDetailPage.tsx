import { useNavigate, useParams } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch";
import type { RecipeResponse, Recipe } from "../../types";
import FavoritesContext from "../../context/FavoritesContext";
import { useContext } from "react";

export default function RecipeDetailPage(){

const favoritesContext = useContext(FavoritesContext)

const navigate = useNavigate()
const { ID } = useParams()
  const { data, loading, error } = useFetch<RecipeResponse>(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${ID}`
  );

  if (loading) return <p>Loading Recipe...</p>;
  if (error) return <p>Error: {error.message}</p>;


  return (
    <div>
        {data?.meals.map((meal) => (
          <li key={meal.idMeal} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <h1>{meal.strMeal}</h1>
            <a href={`${meal.strYoutube}`}>Video Tutorial</a>
              <img 
                src={meal.strMealThumb} 
                alt={meal.strMeal} 
                width="175" 
              />
              
            <p>{meal.strInstructions}</p>

          </li>
        ))}
        <button onClick={() => favoritesContext.addRecipe(ID as string)}>Add Favorite</button>
        <button onClick={()=> navigate(-1)}>Return</button>
    </div>
  );
}