import type {
  ComponentProps,
  ReactNode,
} from 'react';
import styles from './Button.module.css';

type ButtonProps = ComponentProps<'button'> & {
  price?: ReactNode;
};

export function Button({
  children,
  price,
  ...props
}: ButtonProps) {
  return (
    <button {...props} className={styles.button}>
      <span>{children}</span>
      {price}
    </button>
  );
}
