import type { ReactNode } from 'react';
import styles from './Table.module.css';

type TableProps = {
  top?: ReactNode;
  children: ReactNode;
  below?: ReactNode;
};

export function Table({
  top,
  children,
  below,
}: TableProps) {
  return (
    <section>
      <div className={styles.cloth}>
        <div className={styles.top}>{top}</div>
        <div className={styles.spot}>{children}</div>
      </div>
      <div className={styles.below}>{below}</div>
    </section>
  );
}
