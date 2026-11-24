import { useState } from 'react';
import styles from './SearchBar.module.css';

function SearchIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7"></circle>
      <path d="m20 20-3.5-3.5"></path>
    </svg>
  );
}

// variant "hero" is the big search, "compact" sits in the navbar
function SearchBar({ onSearch, variant = 'hero' }) {
  const [query, setQuery] = useState('');

  function handleSubmit(e) {
    e.preventDefault(); // stops the browser from reloading the page
    onSearch(query.trim());
  }

  if (variant === 'compact') {
    return (
      <form className={styles.compact} onSubmit={handleSubmit} role="search">
        <SearchIcon size={15} />
        <input
          type="search"
          placeholder="Search titles"
          aria-label="Search titles"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </form>
    );
  }

  return (
    <form className={styles.hero} onSubmit={handleSubmit} role="search">
      <label>
        <SearchIcon size={18} />
        <input
          type="text"
          placeholder="Search movies, series or anime…"
          aria-label="Search movies, series or anime"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </label>
      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;
