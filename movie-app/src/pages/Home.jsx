import { useState, useEffect } from 'react';
import styles from './Home.module.css';
import HeroSection from '../components/HeroSection/HeroSection.jsx';
import BrowseTitles from '../components/BrowseTitles/BrowseTitles.jsx';
import MovieCard from '../components/MovieCard/MovieCard.jsx';
import LiveRooms from '../components/LiveRooms/LiveRooms.jsx';
import Button from '../components/Button/Button.jsx';

// search/multi returns movies and tv shows, give them one shape
function normalize(item) {
  const isAnime = item.genre_ids?.includes(16) && item.original_language === 'ja';
  return {
    ...item,
    title: item.title || item.name,
    release_date: item.release_date || item.first_air_date,
    type: isAnime ? 'Anime' : item.media_type === 'tv' ? 'Series' : 'Movie'
  };
}

function Home({ query, onSearch, onSelectMovie, onJoinRoom }) {
  const [results, setResults] = useState({ query: '', items: [] });

  const options = {
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
    }
  };

  useEffect(() => {
    if (!query) return;

    async function fetchResults() {
      const res = await fetch(
        `https://api.themoviedb.org/3/search/multi?query=${encodeURIComponent(query)}`,
        options
      );
      const data = await res.json();
      setResults({
        query,
        items: data.results
          .filter(item => item.media_type === 'movie' || item.media_type === 'tv')
          .slice(0, 12)
          .map(normalize)
      });
    }
    fetchResults();
  }, [query]);

  const loading = results.query !== query;

  return (
    <div className={styles.home}>
      <HeroSection onSearch={onSearch} onSelectMovie={onSelectMovie} onJoinRoom={onJoinRoom} />

      <div className={`container ${styles.sections}`}>
        {query && (
          <section id="search-results" className={styles.results}>
            <div className={styles['section-head']}>
              <div>
                <h2>Results for “{query}”</h2>
                <p>{loading ? 'Searching…' : `${results.items.length} titles found`}</p>
              </div>
              <Button variant="secondary" onClick={() => onSearch('')}>Clear search</Button>
            </div>

            {!loading && results.items.length === 0 ? (
              <div className={styles.empty}>
                <h3>Nothing found</h3>
                <p>Check the spelling or try a different title.</p>
              </div>
            ) : (
              <div className={styles.list}>
                {results.items.map(item => (
                  <MovieCard key={`${item.media_type}-${item.id}`} movie={item} onSelect={onSelectMovie} />
                ))}
              </div>
            )}
          </section>
        )}

        <LiveRooms onJoinRoom={onJoinRoom} onSelectMovie={onSelectMovie} />

        <BrowseTitles onSelectMovie={onSelectMovie} />
      </div>
    </div>
  );
}

export default Home;
