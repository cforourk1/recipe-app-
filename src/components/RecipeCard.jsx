// One recipe shown as a card.
// Clicking the card tells the parent which recipe id was picked.
// It is a real <button> so keyboard and screen reader users can activate it.

function RecipeCard({ recipe, onSelect }) {
  return (
    <button
      type="button"
      className="recipe-card"
      onClick={() => onSelect(recipe.id)}
    >
      <h3 className="recipe-card-title">{recipe.title}</h3>
      <p className="recipe-card-summary">{recipe.summary}</p>
      <div className="recipe-card-meta">
        <span>{recipe.minutes} min</span>
        <span>Serves {recipe.servings}</span>
      </div>
      <ul className="recipe-card-tags">
        {recipe.tags.map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>
    </button>
  );
}

export default RecipeCard;
