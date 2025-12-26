import React from "react";
import type { FavoritesContextType } from "../types";

export const FavoritesContext = React.createContext<FavoritesContextType>({
  favoriteRecipes: [],
  addRecipe: () => console.warn('no recipe provided'),
  removeRecipe: () => console.warn('no recipe provided'),
  checkRecipe: () => console.warn('no recipe provided'),
});

export default FavoritesContext