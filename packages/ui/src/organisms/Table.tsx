import type { ReactNode } from 'react';
import styles from './Table.module.css';

type TableProps = { children: ReactNode };

export function Table({ children }: TableProps) {
  return (
    <section>
      <div className={styles.cloth}>
        <div className={styles.spot}>{children}</div>
      </div>
    </section>
  );
}
