import type { ComponentProps } from 'react';
import { Icon, type IconName } from './Icon';
import styles from './IconButton.module.css';

type IconButtonProps = ComponentProps<'button'> & {
  icon: IconName;
  label: string;
  badge?: number;
};

export function IconButton({
  icon,
  label,
  badge,
  ...props
}: IconButtonProps) {
  return (
    <button
      {...props}
      className={styles.button}
      aria-label={label}
    >
      <Icon name={icon} />
      {badge ? (
        <span className={styles.badge}>{badge}</span>
      ) : null}
    </button>
  );
}
