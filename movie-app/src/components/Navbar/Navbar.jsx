import styles from './Navbar.module.css';
import SearchBar from '../SearchBar/SearchBar.jsx';

function Navbar({ currentPage, onNavigate, onSearch, onLogin }) {
  function handleClick(e, target) {
    e.preventDefault();
    onNavigate(target);
  }

  const links = [
    { target: 'home', label: 'Discover', active: currentPage === 'home' || currentPage === 'details' },
    { target: 'rooms', label: 'Live rooms', active: currentPage === 'room' },
    { target: 'history', label: 'My history', active: currentPage === 'history' }
  ];

  return (
    <header className={styles.header}>
      <div className={styles.navbar}>
        <a href="#" className={styles.logo} onClick={e => handleClick(e, 'home')}>
          <span className={styles.brandmark}>
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5v9l7.5-4.5z" fill="currentColor"></path></svg>
          </span>
          CineTalk
        </a>

        <nav className={styles.navLinks}>
          {links.map(link => (
            <a
              key={link.target}
              href="#"
              className={link.active ? styles.active : ''}
              aria-current={link.active ? 'page' : undefined}
              onClick={e => handleClick(e, link.target)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <div className={styles.search}>
            <SearchBar variant="compact" onSearch={onSearch} />
          </div>
          <button className={styles.login} onClick={onLogin}>Log in</button>
          <button className={styles.signup} onClick={onLogin}>Sign up</button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
