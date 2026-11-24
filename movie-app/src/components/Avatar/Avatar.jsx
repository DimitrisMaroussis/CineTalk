import styles from './Avatar.module.css';

const COLORS = ['#3B5BDB', '#C2410C', '#0F766E', '#7C3AED', '#B45309', '#BE185D'];

// same name always gets the same colour
function colorFor(name) {
  let sum = 0;
  for (const char of name) sum += char.charCodeAt(0);
  return COLORS[sum % COLORS.length];
}

function Avatar({ name, size = 28, label }) {
  return (
    <span
      className={styles.avatar}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.4,
        background: label ? 'var(--raised)' : colorFor(name)
      }}
      aria-hidden="true"
    >
      {label || name[0]}
    </span>
  );
}

// overlapping row of avatars
export function AvatarStack({ names, size = 24 }) {
  return (
    <span className={styles.stack}>
      {names.map(name => (
        <Avatar key={name} name={name} size={size} />
      ))}
    </span>
  );
}

export default Avatar;
