// The detail page for a single recipe.
// It gets the whole recipe object plus an onBack handler to return to the list.

function RecipeDetail({ recipe, onBack }) {
  return (
    <article className="recipe-detail">
      <button type="button" className="back-button" onClick={onBack}>
        &larr; Back to all recipes
      </button>

      <h2 className="detail-title">{recipe.title}</h2>
      <p className="detail-summary">{recipe.summary}</p>

      <div className="detail-meta">
        <span>{recipe.minutes} minutes</span>
        <span>Serves {recipe.servings}</span>
      </div>

      <h3 className="detail-heading">Ingredients</h3>
      <ul className="detail-ingredients">
        {recipe.ingredients.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h3 className="detail-heading">Steps</h3>
      <ol className="detail-steps">
        {recipe.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </article>
  );
}

export default RecipeDetail;
