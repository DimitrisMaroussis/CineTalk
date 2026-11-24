import styles from './Button.module.css';

function Button({ variant = 'primary', size, className = '', children, ...props }) {
  return (
    <button
      className={`${styles.button} ${styles[variant]} ${size === 'large' ? styles.large : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
