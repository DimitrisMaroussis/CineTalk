const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w342";
import styles from './MovieCard.module.css';

// demo number until rooms are real, stable per movie
function talkingCount(movie) {
    return (movie.id * 7) % 31;
}

function MovieCard({ movie, onSelect }) {
    const count = talkingCount(movie);
    const year = movie.release_date?.slice(0, 4);
    const released = !movie.release_date || new Date(movie.release_date) <= new Date();

    let status;
    if (!released) status = 'Room opens on release';
    else if (count > 0) status = `${count} talking`;
    else status = 'No room yet · Start one';

    return (
        <button className={styles.card} onClick={() => onSelect?.(movie)}>
            <div className={styles.poster}>
                {movie.poster_path ? (
                    <img src={`${IMAGE_BASE_URL}${movie.poster_path}`} alt="" loading="lazy" />
                ) : (
                    <span className={styles['poster-title']}>{movie.title}</span>
                )}
                <span className={styles.tag}>{movie.type || 'Movie'}</span>
                <span className={`${styles.status} ${released && count > 0 ? styles.live : ''}`}>
                    {released && count > 0 && <i className={styles.dot}></i>}
                    {status}
                </span>
            </div>
            <span className={styles.title}>{movie.title}</span>
            <span className={styles.meta}>
                {year}
                {year && ' · '}
                {movie.vote_average > 0
                    ? <span className={styles.rating}>★ {movie.vote_average.toFixed(1)}</span>
                    : 'Coming soon'}
            </span>
        </button>
    );
}

export default MovieCard;
