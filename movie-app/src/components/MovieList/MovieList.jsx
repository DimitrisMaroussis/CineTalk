import { useState, useEffect } from 'react';
import styles from './MovieList.module.css';
import MovieCard from '../MovieCard/MovieCard';

function MovieList({ onSelectMovie }) {
  const [trending, setTrending] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [popular, setPopular] = useState([]);

  const options = {
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
    }
  };

  useEffect(() => {
    async function fetchMovieCategories() {
      const [trendingRes, upcomingRes, popularRes] = await Promise.all([
        fetch('https://api.themoviedb.org/3/trending/movie/day', options),
        fetch('https://api.themoviedb.org/3/movie/upcoming', options),
        fetch('https://api.themoviedb.org/3/movie/popular', options)
      ]);

      const trendingData = await trendingRes.json();
      const upcomingData = await upcomingRes.json();
      const popularData = await popularRes.json();

      setTrending(trendingData.results.slice(0, 12));
      setUpcoming(upcomingData.results.slice(0, 12));
      setPopular(popularData.results.slice(0, 12));
    }
    fetchMovieCategories();
  }, []);

  return (
    <div className={styles.movieList}>
      <div className={styles['movie-categories']}>
        <div className={styles['section-head']}>
          <h2>Trending</h2>
          <p>What everyone is talking about today.</p>
        </div>
        <div className={styles.list}>
          {trending.map(movie => (
            <MovieCard key={movie.id} movie={movie} onSelect={onSelectMovie} />
          ))}
        </div>
      </div>

      <div className={styles['movie-categories']}>
        <div className={styles['section-head']}>
          <h2>Upcoming</h2>
          <p>Get ready, rooms open on release day.</p>
        </div>
        <div className={styles.list}>
          {upcoming.map(movie => (
            <MovieCard key={movie.id} movie={movie} onSelect={onSelectMovie} />
          ))}
        </div>
      </div>

      <div className={styles['movie-categories']}>
        <div className={styles['section-head']}>
          <h2>Popular</h2>
          <p>The titles with the busiest conversations.</p>
        </div>
        <div className={styles.list}>
          {popular.map(movie => (
            <MovieCard key={movie.id} movie={movie} onSelect={onSelectMovie} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default MovieList;