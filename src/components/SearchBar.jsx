// A controlled search input.
// The parent owns the search text; this component just reports changes up.

function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="recipe-search" className="search-label">
        Search recipes
      </label>
      <input
        id="recipe-search"
        type="search"
        className="search-input"
        placeholder="Try 'pasta' or 'quick'"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

export default SearchBar;
