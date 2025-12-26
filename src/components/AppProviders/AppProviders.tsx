import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import type { FavoritesContextType} from "../../types";
import FavoritesContext from "../../context/FavoritesContext";
import { useLocalStorage } from "../../hooks/useLocalStorage";


interface AppProvidersProps {
  children: ReactNode;
}

  export function AppProviders({ children }: AppProvidersProps) {
  const [favorites, setFavorites] = useState<string[]>([]);

  const [favoriteRecipes, setFavoriteRecipes] = useLocalStorage("Favorites", favorites);


useEffect(()=>{
        console.log("Favorites Array:", favoriteRecipes)
        setFavoriteRecipes("Favorites", favorites)
    }, [favorites])

  const addRecipe = (recipeID: string) => {
    if(!favorites.includes(recipeID)){
    setFavorites((prevFavorites) => [...prevFavorites || [], recipeID])
    }
  }
  const removeRecipe = (recipeID: string) => {
    setFavorites(favoriteRecipes.filter((recipe)=> recipe ! == recipeID))

  }

    const checkRecipe = (recipeID: string) => {
        return favorites?.includes(recipeID)?? false
        }

  const FaveValue: FavoritesContextType = useMemo(() => ({ favoriteRecipes, addRecipe, removeRecipe, checkRecipe}), [favoriteRecipes]);



  return(
     <FavoritesContext.Provider value={FaveValue}>
        {children}
     </FavoritesContext.Provider>
  )
}