import styles from './RoomRow.module.css';
import Button from '../Button/Button.jsx';
import { AvatarStack } from '../Avatar/Avatar.jsx';

const SPOILER_LABELS = {
  free: 'Spoiler free',
  ending: 'Up to the ending',
  all: 'All spoilers'
};

function RoomRow({ title, spoilers, people, lastMessage, names, highlight = false, onJoin }) {
  return (
    <div className={styles.row}>
      <div className={styles.info}>
        <div className={styles.titleLine}>
          <strong>{title}</strong>
          <span className={`${styles.badge} ${styles[spoilers]}`}>{SPOILER_LABELS[spoilers]}</span>
        </div>
        <div className={styles.meta}>
          <AvatarStack names={names} />
          <span><b>{people} people</b> · last message {lastMessage}</span>
        </div>
      </div>
      <Button variant={highlight ? 'primary' : 'secondary'} onClick={onJoin}>Join</Button>
    </div>
  );
}

export default RoomRow;
