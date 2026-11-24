import { useState, useEffect } from 'react';
import styles from './HeroSection.module.css';
import SearchBar from '../SearchBar/SearchBar.jsx';
import { AvatarStack } from '../Avatar/Avatar.jsx';

const BACKDROP_BASE_URL = 'https://image.tmdb.org/t/p/w1280';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w185';

// demo number until rooms are real, same formula as MovieCard
function talkingCount(movie) {
  return (movie.id * 7) % 31;
}

function HeroSection({ onSearch, onSelectMovie, onJoinRoom }) {
  const [trending, setTrending] = useState([]);

  const options = {
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
    }
  };

  useEffect(() => {
    async function fetchTrending() {
      const res = await fetch('https://api.themoviedb.org/3/trending/movie/day', options);
      const data = await res.json();
      setTrending(
        data.results
          .filter(movie => movie.backdrop_path && movie.poster_path)
          .slice(0, 4)
          .map(movie => ({ ...movie, media_type: 'movie', type: 'Movie' }))
      );
    }
    fetchTrending();
  }, []);

  const featured = trending[0];
  const popular = trending.slice(1);

  const backgroundImage = featured
    ? `linear-gradient(90deg, #0A0B10 0%, rgba(10,11,16,0.88) 40%, rgba(10,11,16,0.25) 78%),
       linear-gradient(0deg, #0A0B10 2%, rgba(10,11,16,0) 50%),
       url(${BACKDROP_BASE_URL}${featured.backdrop_path})`
    : undefined;

  return (
    <section className={styles.hero} style={{ backgroundImage }}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <span className={styles.livePill}>
            <i className={styles.pulse}></i>
            128 people talking right now
          </span>

          <h1>
            Movies are better <span>together.</span>
          </h1>

          <p className={styles.lead}>
            Find a film, series or anime and join a live conversation with people watching
            the same thing. Theories, reactions, the moments you can’t keep to yourself.
          </p>

          <SearchBar onSearch={onSearch} />

          {popular.length > 0 && (
            <div className={styles.popular}>
              <span>Popular now:</span>
              {popular.map(movie => (
                <button key={movie.id} onClick={() => onSelectMovie(movie)}>
                  {movie.title}
                </button>
              ))}
            </div>
          )}
        </div>

        {featured && (
          <div className={styles.featured}>
            <div className={styles.featuredHead}>
              <span>Featured room</span>
              <span className={styles.live}><i className={styles.dot}></i>Live</span>
            </div>

            <button className={styles.featuredTitle} onClick={() => onSelectMovie(featured)}>
              <img src={`${IMAGE_BASE_URL}${featured.poster_path}`} alt="" />
              <span>
                <strong>{featured.title}</strong>
                <span>First watch reactions</span>
                <small>Spoilers up to the ending</small>
              </span>
            </button>

            <div className={styles.message}>
              <small>Maya · just now</small>
              I did not expect the last act to hit that hard.
            </div>

            <div className={styles.featuredFoot}>
              <span className={styles.people}>
                <AvatarStack names={['Maya', 'Leo', 'Sam']} size={28} />
                +{talkingCount(featured) + 10} in room
              </span>
              <button className={styles.join} onClick={() => onJoinRoom(featured)}>Join room</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default HeroSection;
