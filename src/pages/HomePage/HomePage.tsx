import { useFetch } from "../../hooks/useFetch"
import type { CategoriesResponse } from "../../types"

export default function Homepage() {
  const { data, loading, error } = useFetch<CategoriesResponse>(
    "https://www.themealdb.com/api/json/v1/1/categories.php"
  );
  console.log(data)
  if (loading) return <p>Loading categories...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <main>
      <h1>Meal Categories</h1>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {data?.categories.map((category) => (
          <li key={category.idCategory} style={{ margin: '10px 0' }}>
            <a 
              href={`/category/${category.strCategory}`}
              style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: 'blue' }}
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