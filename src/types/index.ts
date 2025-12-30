

export interface Category{
idCategory: number
strCategory: string
strCategoryThumb: string
strCategoryDescription: string
}

export interface CategoriesResponse {
  categories: Category[];
}

export interface Meal{
idMeal: string
strMeal: string
strMealThumb: string
strCategoryDescription: string
}

export interface MealResponse {
  meals: Meal[];
}

export interface Recipe{
idMeal: string
strMeal: string
strCategory: string
strArea: string
strInstructions: string
strMealThumb: string
strYoutube: string
}

export interface RecipeResponse {
  meals: Recipe[];
}

export interface FavoritesContextType{
    favoriteRecipes: string[]
    addRecipe: (recipeID: string)=> void
    removeRecipe: (recipeID: string)=> void
    checkRecipe: (recipeID: string)=> void
}

export interface FavoriteItemProps {
  recipeId: string;
}