"use client";

import { useParams } from "next/navigation";
import RecipeGrid from "@/components/RecipeGrid";
import { getMealsByArea } from "@/actions/mealdb.actions";

// ✅ Wrapper function to filter Beef meals
const getFilteredMealsByArea = async (area) => {
  const result = await getMealsByArea(area);

  if (!result?.meals) return result;

  const filteredMeals = result.meals.filter(
    (meal) => !meal.strMeal.toLowerCase().includes("beef")
  );

  return {
    ...result,
    meals: filteredMeals,
  };
};

export default function CuisineRecipesPage() {
  const params = useParams();
  const cuisine = params.cuisine;

  return (
    <RecipeGrid
      type="cuisine"
      value={cuisine}
      fetchAction={getFilteredMealsByArea} // ✅ use filtered function
      backLink="/dashboard"
    />
  );
}