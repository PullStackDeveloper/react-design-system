import type { ReactNode } from 'react';
import styles from './Counter.module.css';

type CounterProps = { children: ReactNode };

export function Counter({ children }: CounterProps) {
  return (
    <section className={styles.counter}>
      {children}
    </section>
  );
}
