# Lincoln's Kitchen

A simple recipe app built with React and Vite. Browse recipes, search by name
or tag, and click any recipe to see its full ingredients and steps.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## How it's built

- **Vite + React** for the project setup
- **Sample data** lives in `src/data/recipes.js`
- **Components** in `src/components/`:
  - `RecipeList.jsx` — the list page that shows all (or filtered) recipes
  - `RecipeCard.jsx` — the card format for a single recipe
  - `RecipeDetail.jsx` — the detail page for one recipe
  - `SearchBar.jsx` — the search input
- **App.jsx** holds the state (search text + selected recipe) and filters the list

## How this maps to the rubric

| Rubric item | Where it lives |
| --- | --- |
| Project setup | `package.json`, `vite.config.js`, this repo |
| UI generation | `index.css` + all components |
| Sample data | `src/data/recipes.js` (6 recipes) |
| Recipe display | `RecipeList.jsx` + `RecipeCard.jsx` |
| Recipe detail component | `RecipeDetail.jsx` |
| Search functionality | filter logic in `App.jsx`, input in `SearchBar.jsx` |

## Accessibility notes

- Each card is a real `<button>`, so it works with keyboard and screen readers
- The search input has a visible, linked `<label>`
- Focus rings are clearly visible (3px tomato outline)
- Color contrast meets WCAG AA
- Respects `prefers-reduced-motion`
