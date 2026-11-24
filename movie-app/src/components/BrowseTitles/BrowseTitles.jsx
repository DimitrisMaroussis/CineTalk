import { useState, useEffect } from 'react';
import styles from './BrowseTitles.module.css';
import MovieCard from '../MovieCard/MovieCard.jsx';
import Button from '../Button/Button.jsx';

const API = 'https://api.themoviedb.org/3';
const LIMIT = 30;

const ANIMATION = 16;
// news, reality, soap and talk shows crowd out real series
const SKIP_TV_GENRES = [10763, 10764, 10766, 10767];

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'movie', label: 'Movies' },
  { key: 'series', label: 'Series' },
  { key: 'anime', label: 'Anime' }
];

// each filter mixes a popular list with a trending one
const SOURCES = {
  all: ['/trending/all/week', '/movie/popular', '/tv/popular'],
  movie: ['/movie/popular', '/trending/movie/week'],
  series: ['/tv/popular', '/trending/tv/week'],
  anime: [
    '/discover/tv?with_genres=16&with_original_language=ja&sort_by=popularity.desc',
    '/discover/movie?with_genres=16&with_original_language=ja&sort_by=popularity.desc',
    '/discover/tv?with_genres=16&with_original_language=ja&sort_by=popularity.desc&page=2'
  ]
};

// give movies and tv shows the same shape so MovieCard can show both
function normalize(item, mediaType) {
  const type = item.media_type || mediaType;
  const isAnime = item.genre_ids?.includes(ANIMATION) && item.original_language === 'ja';
  return {
    ...item,
    media_type: type,
    title: item.title || item.name,
    release_date: item.release_date || item.first_air_date,
    type: isAnime ? 'Anime' : type === 'tv' ? 'Series' : 'Movie'
  };
}

function mediaTypeOf(path) {
  if (path.includes('/tv')) return 'tv';
  if (path.includes('/movie')) return 'movie';
  return undefined;
}

// take one from each list in turn, skipping duplicates
function mix(lists) {
  const result = [];
  const seen = new Set();
  const longest = Math.max(...lists.map(list => list.length));

  for (let i = 0; i < longest && result.length < LIMIT; i++) {
    for (const list of lists) {
      const item = list[i];
      if (!item || result.length >= LIMIT) continue;
      const key = `${item.media_type}-${item.id}`;
      if (!seen.has(key)) {
        seen.add(key);
        result.push(item);
      }
    }
  }
  return result;
}

const PAGE_SIZE = 20;

const SORTS = [
  { key: 'talked', label: 'Most talked about' },
  { key: 'rating', label: 'Highest rated' },
  { key: 'newest', label: 'Newest' }
];

// demo number until rooms are real, same formula as MovieCard
function talkingCount(movie) {
  return (movie.id * 7) % 31;
}

function sortTitles(list, sort) {
  const sorted = [...list];
  if (sort === 'talked') sorted.sort((a, b) => talkingCount(b) - talkingCount(a));
  if (sort === 'rating') sorted.sort((a, b) => b.vote_average - a.vote_average);
  if (sort === 'newest') sorted.sort((a, b) => (b.release_date || '').localeCompare(a.release_date || ''));
  return sorted;
}

function keep(item, filter) {
  if (item.media_type !== 'movie' && item.media_type !== 'tv') return false; // trending/all includes people
  if (item.media_type === 'tv' && item.genre_ids?.some(id => SKIP_TV_GENRES.includes(id))) return false;
  if (filter === 'series') return item.type === 'Series';
  if (filter === 'movie') return item.type === 'Movie';
  return true;
}

function BrowseTitles({ onSelectMovie }) {
  const [filter, setFilter] = useState('all');
  const [titles, setTitles] = useState({});
  const [sort, setSort] = useState('talked');
  const [visible, setVisible] = useState(PAGE_SIZE);

  const options = {
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
    }
  };

  useEffect(() => {
    if (titles[filter]) return; // already loaded

    async function fetchTitles() {
      const responses = await Promise.all(
        SOURCES[filter].map(path => fetch(`${API}${path}`, options))
      );
      const data = await Promise.all(responses.map(res => res.json()));

      const lists = data.map((d, i) =>
        d.results
          .map(item => normalize(item, mediaTypeOf(SOURCES[filter][i])))
          .filter(item => keep(item, filter))
      );

      setTitles(prev => ({ ...prev, [filter]: mix(lists) }));
    }
    fetchTitles();
  }, [filter]);

  function pickFilter(key) {
    setFilter(key);
    setVisible(PAGE_SIZE);
  }

  const list = titles[filter] && sortTitles(titles[filter], sort);

  return (
    <section id="browse" className={styles.browse}>
      <div className={styles['section-head']}>
        <div>
          <h2>Find a conversation</h2>
          <p>The 30 most popular and trending titles this week.</p>
        </div>

        <div className={styles.controls}>
          <div className={styles.filters} role="group" aria-label="Filter titles">
            {FILTERS.map(f => (
              <button
                key={f.key}
                className={`${styles.chip} ${filter === f.key ? styles.active : ''}`}
                aria-pressed={filter === f.key}
                onClick={() => pickFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <span className={styles.divider}></span>
          <label className={styles.sort}>
            <span className={styles.srOnly}>Sort by</span>
            <select value={sort} onChange={e => setSort(e.target.value)}>
              {SORTS.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
            </select>
          </label>
        </div>
      </div>

      {!list ? (
        <p className={styles.loading}>Loading titles…</p>
      ) : (
        <>
          <div className={styles.list}>
            {list.slice(0, visible).map(item => (
              <MovieCard key={`${item.media_type}-${item.id}`} movie={item} onSelect={onSelectMovie} />
            ))}
          </div>
          {visible < list.length && (
            <Button variant="secondary" className={styles.more} onClick={() => setVisible(list.length)}>
              Show {list.length - visible} more
            </Button>
          )}
        </>
      )}
    </section>
  );
}

export default BrowseTitles;
