import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span>CineTalk · A place for the conversations around what you watch. Data from TMDB.</span>
        <span className={styles.links}>
          <a href="#">Community guidelines</a>
          <a href="#">About</a>
          <a href="#">Privacy</a>
        </span>
      </div>
    </footer>
  );
}

export default Footer;
