import { useNavigate, useParams } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch";
import type { MealResponse } from "../../types";

export default function CategoryPage(){

    const navigate = useNavigate()
const { category } = useParams()
  const { data, loading, error } = useFetch<MealResponse>(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
  );

  if (loading) return <p>Loading meals...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <main>
      <h1>{category}</h1>
    <button onClick={()=> navigate(-1)}>Return</button>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {data?.meals.map((meal) => (
          <li key={meal.idMeal} style={{ margin: '10px 0' }}>
            <a 
              href={`/recipe/${meal.idMeal}`}
              style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: 'blue' }}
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
  );
}