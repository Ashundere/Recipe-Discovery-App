import { useNavigate, useParams } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch";
import type { RecipeResponse, Recipe } from "../../types";
import FavoritesContext from "../../context/FavoritesContext";
import { useContext } from "react";

export default function SearchPage(){

const favoritesContext = useContext(FavoritesContext)

const navigate = useNavigate()
const { Query } = useParams()
  const { data, loading, error } = useFetch<RecipeResponse>(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${Query}`
  );
  console.log(data)
  console.log(Query)

  if (loading) return <p>Loading Search...</p>;
  if (error) return <p>Error: {error.message}</p>;

  if (data == null){
    return(
        <div>
            <h1>Search Results for {Query}:</h1>
            <p> No valid results</p>
        </div>
    )
  }

  return (
    <div>
    <main>
      <h1>Search Results for {Query}:</h1>
    <button onClick={()=> navigate(-1)}>Return</button>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {data?.meals.map((meal) => (
          <li key={meal.idMeal} style={{ margin: '10px 0' }}>
            <a 
              href={`/recipe/${meal.idMeal}`}
            >
              <img 
                src={meal.strMealThumb} 
                alt={meal.strMeal} 
                width="50" 
              />
              <span>{meal.strMeal}</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
    </div>
  );
}