import { useState, useEffect } from 'react';
import styles from './LiveRooms.module.css';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w185';

const ROOM_TOPICS = [
  'Theories & hidden details',
  'First watch reactions',
  'Spoiler-free hype',
  'Was the ending earned?'
];

// demo number until rooms are real, same formula as MovieCard
function talkingCount(movie) {
  return (movie.id * 7) % 31;
}

function LiveRooms({ onJoinRoom, onSelectMovie }) {
  const [movies, setMovies] = useState([]);

  const options = {
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
    }
  };

  useEffect(() => {
    async function fetchNowPlaying() {
      const res = await fetch('https://api.themoviedb.org/3/movie/now_playing', options);
      const data = await res.json();
      setMovies(
        data.results
          .filter(movie => movie.poster_path)
          .slice(0, 6)
          .map(movie => ({ ...movie, media_type: 'movie', type: 'Movie' }))
      );
    }
    fetchNowPlaying();
  }, []);

  return (
    <section id="live-rooms" className={styles.liveRooms}>
      <div className={styles['section-head']}>
        <div>
          <h2>Live now</h2>
          <p>Drop into a conversation that’s already happening.</p>
        </div>
      </div>

      <div className={styles.rail}>
        {movies.map((movie, i) => {
          const topic = ROOM_TOPICS[i % ROOM_TOPICS.length];
          return (
            <div key={movie.id} className={styles.room}>
              <button className={styles.poster} onClick={() => onSelectMovie(movie)} aria-label={`Open ${movie.title}`}>
                <img src={`${IMAGE_BASE_URL}${movie.poster_path}`} alt="" />
              </button>
              <div className={styles.info}>
                <div>
                  <strong>{movie.title}</strong>
                  <span>{topic}</span>
                </div>
                <div className={styles.foot}>
                  <span className={styles.count}>
                    <i className={styles.dot}></i>
                    {talkingCount(movie) + 3} talking
                  </span>
                  <button className={styles.join} onClick={() => onJoinRoom(movie, topic)}>Join</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default LiveRooms;
