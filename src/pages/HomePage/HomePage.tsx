import { useFetch } from "../../hooks/useFetch"
import type { CategoriesResponse } from "../../types"
import { useNavigate } from "react-router-dom";



export default function Homepage() {
  const { data, loading, error } = useFetch<CategoriesResponse>(
    "https://www.themealdb.com/api/json/v1/1/categories.php"
  );
  const navigate = useNavigate()
  if (loading) return <p>Loading categories...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <main>
      <h1>Meal Categories</h1>
      <button onClick={()=> navigate("favorites")}>Favorites</button>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {data?.categories.map((category) => (
          <li key={category.idCategory} style={{ margin: '10px 0' }}>
            <a 
              href={`/category/${category.strCategory}`}
            >
              <img 
                src={category.strCategoryThumb} 
                alt={category.strCategory} 
                width="50" 
              />
              <span>{category.strCategory}</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}