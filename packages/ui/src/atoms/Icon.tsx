import styles from './Icon.module.css';

const drawings = {
  reset: 'M4 5v5h5M4.6 10A8 8 0 1 1 4 13.5',
  ticket:
    'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
};

export type IconName = keyof typeof drawings;

type IconProps = { name: IconName };

export function Icon({ name }: IconProps) {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d={drawings[name]} />
    </svg>
  );
}
