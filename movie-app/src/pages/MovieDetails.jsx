import { useState, useEffect } from 'react';
import styles from './MovieDetails.module.css';
import Button from '../components/Button/Button.jsx';
import RoomRow from '../components/RoomRow/RoomRow.jsx';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const BACKDROP_BASE_URL = 'https://image.tmdb.org/t/p/w1280';

// ordered from least to most revealing
const SPOILER_LEVELS = [
  { key: 'free', label: 'Spoiler free' },
  { key: 'ending', label: 'Up to the ending' },
  { key: 'all', label: 'Everything' }
];

function levelRank(key) {
  return SPOILER_LEVELS.findIndex(level => level.key === key);
}

// demo number until rooms are real, same formula as MovieCard
function talkingCount(movie) {
  return (movie.id * 7) % 31;
}

function formatRuntime(minutes) {
  if (!minutes) return null;
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

function formatSeasons(seasons) {
  if (!seasons) return null;
  return seasons === 1 ? '1 season' : `${seasons} seasons`;
}

// tv shows use name/first_air_date, keep the movie field names
function normalize(item, mediaType) {
  const type = item.media_type || mediaType;
  const isAnime = item.genre_ids?.includes(16) && item.original_language === 'ja';
  return {
    ...item,
    media_type: type,
    title: item.title || item.name,
    release_date: item.release_date || item.first_air_date,
    type: isAnime ? 'Anime' : type === 'tv' ? 'Series' : 'Movie'
  };
}

function MovieDetails({ movie, isSaved, onToggleSave, onSelectMovie, onJoinRoom, onBack }) {
  const [details, setDetails] = useState(null);
  const [spoilerLevel, setSpoilerLevel] = useState('ending');
  const [copied, setCopied] = useState(false);
  const isTv = movie.media_type === 'tv';

  const options = {
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
    }
  };

  useEffect(() => {
    async function fetchDetails() {
      const res = await fetch(
        `https://api.themoviedb.org/3/${isTv ? 'tv' : 'movie'}/${movie.id}?append_to_response=recommendations`,
        options
      );
      const data = await res.json();
      setDetails({
        ...data,
        id: movie.id,
        title: data.title || data.name,
        release_date: data.release_date || data.first_air_date
      });
    }
    fetchDetails();
  }, [movie.id, isTv]);

  // show the card data straight away, fill in the rest when it arrives
  const info = details?.id === movie.id ? details : movie;
  const count = talkingCount(movie);
  const meta = [
    info.release_date?.slice(0, 4),
    info.genres?.map(g => g.name).slice(0, 3).join(', '),
    isTv ? formatSeasons(info.number_of_seasons) : formatRuntime(info.runtime)
  ].filter(Boolean);
  const more = (info.recommendations?.results || [])
    .filter(item => item.poster_path)
    .slice(0, 4)
    .map(item => normalize(item, isTv ? 'tv' : 'movie'));

  const rooms = [
    { title: 'First watch reactions', spoilers: 'ending', people: count + 3, lastMessage: '10s ago', names: ['Maya', 'Leo', 'Sam'] },
    { title: 'What’s your favorite scene?', spoilers: 'free', people: Math.max(2, Math.round(count / 2)), lastMessage: '1m ago', names: ['Ana', 'Jon'] },
    { title: 'Theories & hidden details', spoilers: 'all', people: Math.max(2, Math.round(count / 3)), lastMessage: '3m ago', names: ['Kira'] }
  ];
  const visibleRooms = rooms.filter(room => levelRank(room.spoilers) <= levelRank(spoilerLevel));
  const hiddenCount = rooms.length - visibleRooms.length;

  async function share() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}?title=${movie.id}`);
    } catch {
      // clipboard blocked, still show feedback
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className={styles.details}>
      <div
        className={styles.backdrop}
        style={info.backdrop_path ? {
          backgroundImage: `linear-gradient(0deg, #0A0B10 0%, rgba(10,11,16,0.55) 55%, rgba(10,11,16,0.35) 100%), url(${BACKDROP_BASE_URL}${info.backdrop_path})`
        } : undefined}
      ></div>

      <div className={`container ${styles.content}`}>
        <button className={styles.back} onClick={onBack}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>
          Back to Discover
        </button>

        <div className={styles.top}>
          <div className={styles.poster}>
            {info.poster_path
              ? <img src={`${IMAGE_BASE_URL}${info.poster_path}`} alt={`${info.title} poster`} />
              : <span>{info.title}</span>}
          </div>

          <div className={styles.info}>
            <span className={styles.eyebrow}>{[movie.type || 'Movie', ...meta].join(' · ')}</span>
            <h1>{info.title}</h1>

            <div className={styles.stats}>
              {info.vote_average > 0 && (
                <>
                  <span className={styles.rating}>★ {info.vote_average.toFixed(1)} <span>TMDB</span></span>
                  <span className={styles.sep}></span>
                </>
              )}
              <span className={styles.live}><i className={styles.dot}></i>{rooms.reduce((n, r) => n + r.people, 0)} talking now in {rooms.length} rooms</span>
            </div>

            {info.tagline && <p className={styles.tagline}>“{info.tagline}”</p>}

            <p className={styles.synopsis}>
              {info.overview || 'No synopsis yet. Join a room and tell people what it’s about.'}
            </p>

            <div className={styles.actions}>
              <Button size="large" onClick={() => onJoinRoom(movie, rooms[0].title)}>
                <i className={styles.darkDot}></i>
                Join the busiest room
              </Button>
              <Button size="large" variant="secondary" onClick={() => onToggleSave(movie)} aria-pressed={isSaved}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
                {isSaved ? 'Saved' : 'Save to my list'}
              </Button>
              <Button size="large" variant="secondary" onClick={share} aria-label="Copy link to this title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path><path d="m16 6-4-4-4 4"></path><path d="M12 2v13"></path></svg>
                {copied && 'Link copied'}
              </Button>
            </div>

            <div className={styles.spoilers}>
              <div className={styles.spoilersHead}>
                <strong>Your spoiler level</strong>
                <span>Rooms above your level are hidden</span>
              </div>
              <div className={styles.segmented} role="radiogroup" aria-label="Spoiler level">
                {SPOILER_LEVELS.map(level => (
                  <button
                    key={level.key}
                    role="radio"
                    aria-checked={spoilerLevel === level.key}
                    className={spoilerLevel === level.key ? styles.selected : ''}
                    onClick={() => setSpoilerLevel(level.key)}
                  >
                    {level.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <section className={styles.rooms}>
            <div className={styles.roomsHead}>
              <h2>Conversations for this title</h2>
              <span>Sorted by people in room</span>
            </div>

            {visibleRooms.map((room, i) => (
              <RoomRow
                key={room.title}
                {...room}
                highlight={i === 0}
                onJoin={() => onJoinRoom(movie, room.title)}
              />
            ))}

            {hiddenCount > 0 && (
              <p className={styles.hidden}>
                {hiddenCount} {hiddenCount === 1 ? 'room is' : 'rooms are'} hidden by your spoiler level.
              </p>
            )}

            <button className={styles.start} onClick={() => onJoinRoom(movie, 'New room')}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
              Start a new room
            </button>
          </section>

          {more.length > 0 && (
            <aside className={styles.more}>
              <h3>People here also talk about</h3>
              <div className={styles.moreGrid}>
                {more.map(item => (
                  <button key={item.id} onClick={() => onSelectMovie(item)}>
                    <img src={`https://image.tmdb.org/t/p/w342${item.poster_path}`} alt="" />
                    <span>{item.title}</span>
                  </button>
                ))}
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
