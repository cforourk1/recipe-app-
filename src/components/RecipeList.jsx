// The list page.
// It receives an already-filtered array and maps each recipe to a card.
// If the array is empty, it shows a friendly message instead of a blank screen.

import RecipeCard from "./RecipeCard.jsx";

function RecipeList({ recipes, onSelect }) {
  if (recipes.length === 0) {
    return (
      <p className="empty-message">
        No recipes match that search. Try a different word.
      </p>
    );
  }

  return (
    <section className="recipe-list" aria-label="Recipe results">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} onSelect={onSelect} />
      ))}
    </section>
  );
}

export default RecipeList;
