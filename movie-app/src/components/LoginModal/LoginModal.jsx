import { useState, useEffect } from 'react';
import styles from './LoginModal.module.css';
import Button from '../Button/Button.jsx';

function LoginModal({ onClose }) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  function handleSubmit(e) {
    e.preventDefault();
    if (email.trim()) setSent(true);
  }

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose} aria-label="Close">×</button>

        <div className={styles.brand}>
          <span className={styles.brandmark}>
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5v9l7.5-4.5z" fill="currentColor"></path></svg>
          </span>
          CineTalk
        </div>

        {sent ? (
          <>
            <h2>Check your inbox</h2>
            <p>We sent a sign-in link to <strong>{email}</strong>. Open it on this device to continue.</p>
            <Button variant="secondary" className={styles.full} onClick={onClose}>Done</Button>
          </>
        ) : (
          <>
            <h2>Pick up where you left off</h2>
            <p>
              Log in to save your history, follow titles and keep your profile across devices.
              You can explore and join public rooms without an account.
            </p>

            <form onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                autoFocus
                required
              />
              <Button type="submit" className={styles.full}>Continue with email</Button>
            </form>

            <div className={styles.divider}><span>or</span></div>

            <Button variant="secondary" className={styles.full}>Continue with Google</Button>
          </>
        )}
      </div>
    </div>
  );
}

export default LoginModal;
