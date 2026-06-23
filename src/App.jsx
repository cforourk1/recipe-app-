// Top-level component.
// It owns two pieces of state:
//   - query: the current search text
//   - selectedId: which recipe the user is viewing (null means the list page)
// Everything else is derived from those.

import { useState } from "react";
import { recipes } from "./data/recipes.js";
import SearchBar from "./components/SearchBar.jsx";
import RecipeList from "./components/RecipeList.jsx";
import RecipeDetail from "./components/RecipeDetail.jsx";

function App() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  // Filter recipes by title OR any tag. Lowercasing both sides makes the
  // search case-insensitive so "Pasta" and "pasta" both match.
  const search = query.trim().toLowerCase();
  const visibleRecipes = recipes.filter((recipe) => {
    const inTitle = recipe.title.toLowerCase().includes(search);
    const inTags = recipe.tags.some((tag) => tag.toLowerCase().includes(search));
    return inTitle || inTags;
  });

  // Find the full recipe object that matches the selected id.
  const selectedRecipe = recipes.find((recipe) => recipe.id === selectedId);

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Lincoln's Kitchen</h1>
        <p className="app-tagline">Simple recipes, easy to find.</p>
      </header>

      <main className="app-main">
        {selectedRecipe ? (
          <RecipeDetail
            recipe={selectedRecipe}
            onBack={() => setSelectedId(null)}
          />
        ) : (
          <>
            <SearchBar value={query} onChange={setQuery} />
            <p className="result-count">
              {visibleRecipes.length} recipe
              {visibleRecipes.length === 1 ? "" : "s"}
            </p>
            <RecipeList recipes={visibleRecipes} onSelect={setSelectedId} />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
