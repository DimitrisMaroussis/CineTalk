import { useState, useEffect, useRef } from 'react';
import styles from './ChatRoom.module.css';
import Button from '../components/Button/Button.jsx';
import Avatar from '../components/Avatar/Avatar.jsx';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w185';

const STARTER_MESSAGES = [
  { id: 1, author: 'Maya', time: '6 min ago', text: 'Just finished it. I need to talk about this right now.', likes: 8 },
  { id: 2, author: 'Leo', time: '4 min ago', text: 'The music in the last act made the whole room hold its breath.', likes: 12 },
  { id: 3, author: 'Sam', time: '2 min ago', text: 'The final shot changes how you read the opening scene. Rewatch it and you’ll see.', spoiler: true },
  { id: 4, author: 'Maya', time: '1 min ago', text: 'Okay who else wants to go again this weekend?' }
];

const REPLIES = [
  'Ha, exactly what I was thinking.',
  'Hmm, I read it completely differently the first time.',
  'That’s a great point, I need a rewatch now.',
  'Okay this room is the best part of my night.'
];

const PEOPLE = ['Maya', 'Leo', 'Sam'];

// demo number until rooms are real, same formula as MovieCard
function talkingCount(movie) {
  return (movie.id * 7) % 31;
}

function ChatRoom({ movie, roomName, onLeave }) {
  const [messages, setMessages] = useState(STARTER_MESSAGES);
  const [text, setText] = useState('');
  const [markSpoiler, setMarkSpoiler] = useState(false);
  const [revealed, setRevealed] = useState([]);
  const [liked, setLiked] = useState([]);
  const [typing, setTyping] = useState(false);
  const [copied, setCopied] = useState(false);
  const bodyRef = useRef(null);

  const people = talkingCount(movie) + 3;

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  function sendMessage(e) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;

    setMessages(prev => [...prev, { id: Date.now(), author: 'You', time: 'just now', text: value, me: true, spoiler: markSpoiler }]);
    setText('');
    setMarkSpoiler(false);
    setTyping(true);

    // someone in the room answers back
    setTimeout(() => {
      setTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now(),
        author: 'Maya',
        time: 'just now',
        text: REPLIES[prev.length % REPLIES.length]
      }]);
    }, 1600);
  }

  function toggleLike(id) {
    setLiked(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }

  async function copyInvite() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}?room=${movie.id}`);
    } catch {
      // clipboard blocked, still show feedback
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className={`container ${styles.chatRoom}`}>
      <div className={styles.bar}>
        <button className={styles.back} onClick={onLeave} aria-label={`Back to ${movie.title}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>
        </button>
        {movie.poster_path && <img src={`${IMAGE_BASE_URL}${movie.poster_path}`} alt="" />}
        <div className={styles.title}>
          <span>{movie.title}</span>
          <h1>{roomName}</h1>
        </div>
        <span className={styles.livePill}><i className={styles.dot}></i>{people} here now</span>
        <span className={styles.spoilerPill}>Spoilers up to the ending</span>
        <Button variant="secondary" onClick={onLeave}>Leave room</Button>
      </div>

      <div className={styles.room}>
        <section className={styles.chatbox}>
          <div className={styles.body} ref={bodyRef}>
            <div className={styles.divider}><span>Room opened 40 minutes ago</span></div>

            {messages.map(message => {
              if (message.me) {
                return (
                  <div key={message.id} className={styles.mine}>
                    <small>You · {message.time}</small>
                    <div className={styles.myBubble}>{message.text}</div>
                    {message.spoiler && <span className={styles.sentSpoiler}>Sent as spoiler</span>}
                  </div>
                );
              }

              const hidden = message.spoiler && !revealed.includes(message.id);
              const isLiked = liked.includes(message.id);
              const likes = (message.likes || 0) + (isLiked ? 1 : 0);

              return (
                <div key={message.id} className={styles.message}>
                  <Avatar name={message.author} size={34} />
                  <div className={styles.messageBody}>
                    <small><b>{message.author}</b> · {message.time}</small>
                    {hidden ? (
                      <button className={styles.spoiler} onClick={() => setRevealed(prev => [...prev, message.id])}>
                        <span className={styles.blur} aria-hidden="true">{message.text}</span>
                        <span className={styles.reveal}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                          Spoiler · tap to reveal
                        </span>
                      </button>
                    ) : (
                      <div className={styles.bubble}>{message.text}</div>
                    )}
                    <button
                      className={`${styles.like} ${isLiked ? styles.liked : ''}`}
                      onClick={() => toggleLike(message.id)}
                      aria-pressed={isLiked}
                      aria-label={isLiked ? 'Unlike' : 'Like'}
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.1C1 8.4 3.2 5 6.6 5c2 0 3.6 1.1 4.4 2.6h2C13.8 6.1 15.4 5 17.4 5 20.8 5 23 8.4 21.5 11.9 19.5 16.4 12 21 12 21z"></path></svg>
                      {likes > 0 && likes}
                    </button>
                  </div>
                </div>
              );
            })}

            {typing && <span className={styles.typing}>Maya is typing…</span>}
          </div>

          <form className={styles.compose} onSubmit={sendMessage}>
            <input
              placeholder={`Say something about ${movie.title}…`}
              aria-label="Message"
              value={text}
              onChange={e => setText(e.target.value)}
            />
            <button
              type="button"
              className={`${styles.spoilerToggle} ${markSpoiler ? styles.on : ''}`}
              aria-pressed={markSpoiler}
              onClick={() => setMarkSpoiler(!markSpoiler)}
            >
              {markSpoiler ? 'Spoiler on' : 'Mark spoiler'}
            </button>
            <button type="submit" className={styles.send}>Send</button>
          </form>
        </section>

        <aside className={styles.side}>
          <div className={styles.panel}>
            <div className={styles.panelHead}>
              <h2>In the room</h2>
              <span>{people} people</span>
            </div>
            <ul className={styles.people}>
              {PEOPLE.map((name, i) => (
                <li key={name}>
                  <Avatar name={name} size={30} />
                  {name}
                  {i === 0 && <span>Host</span>}
                </li>
              ))}
              <li className={styles.others}>
                <Avatar name="+" label={`+${people - PEOPLE.length}`} size={30} />
                and {people - PEOPLE.length} others
              </li>
            </ul>
          </div>

          <div className={styles.panel}>
            <h2>Room rules</h2>
            <ul className={styles.rules}>
              <li>Spoilers up to the ending are fine here.</li>
              <li>Mark anything bigger as a spoiler.</li>
              <li>Be kind, keep it about the story.</li>
            </ul>
            <p className={styles.notice}>
              This is a community conversation, not a watch party. Start the title on your own
              streaming service, then chat here.
            </p>
            <Button variant="secondary" onClick={copyInvite}>
              {copied ? '✓ Invite link copied' : 'Copy invite link'}
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default ChatRoom;
