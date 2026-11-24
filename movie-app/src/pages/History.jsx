import styles from './History.module.css';
import Button from '../components/Button/Button.jsx';
import MovieCard from '../components/MovieCard/MovieCard.jsx';

function History({ saved, onSelectMovie, onExplore, onLogin }) {
  return (
    <div className={`container ${styles.history}`}>
      <div className={styles.top}>
        <div>
          <span className={styles.eyebrow}>Your CineTalk</span>
          <h1>My history</h1>
          <p>Keep track of the titles and conversations you care about.</p>
        </div>
        <Button onClick={onLogin}>Log in to sync</Button>
      </div>

      {saved.length === 0 ? (
        <div className={styles.empty}>
          <span className={styles.icon}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
          </span>
          <h2>Your list starts here</h2>
          <p>Save a title or join a room, then find it here next time.</p>
          <Button variant="secondary" onClick={onExplore}>Explore titles</Button>
        </div>
      ) : (
        <section className={styles.saved}>
          <h2>Saved titles <span>{saved.length}</span></h2>
          <div className={styles.list}>
            {saved.map(movie => (
              <MovieCard key={`${movie.media_type}-${movie.id}`} movie={movie} onSelect={onSelectMovie} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default History;
