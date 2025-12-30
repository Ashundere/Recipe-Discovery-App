import { useEffect, useMemo, useState, type ReactNode } from "react";

import FavoritesContext from "../../context/FavoritesContext";
import { useLocalStorage } from "../../hooks/useLocalStorage";


interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  const [favoriteRecipes, setFavoriteRecipes] = useLocalStorage<string[]>("Favorites", []);

  const addRecipe = (recipeID: string) => {
    if (!favoriteRecipes.includes(recipeID)) {
      setFavoriteRecipes((prev) => [...prev, recipeID]);
    }
  };

  const removeRecipe = (recipeID: string) => {
    setFavoriteRecipes((prev) => prev.filter((id) => id !== recipeID));
  };

  const checkRecipe = (recipeID: string) => {
    return favoriteRecipes.includes(recipeID);
  };

  const FaveValue = useMemo(() => ({ 
    favoriteRecipes, 
    addRecipe, 
    removeRecipe, 
    checkRecipe 
  }), [favoriteRecipes]);

  return (
    <FavoritesContext.Provider value={FaveValue}>
      {children}
    </FavoritesContext.Provider>
  );
}
