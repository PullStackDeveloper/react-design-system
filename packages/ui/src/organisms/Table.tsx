import type { ReactNode } from 'react';
import styles from './Table.module.css';

type TableProps = {
  children: ReactNode;
  below?: ReactNode;
};

export function Table({
  children,
  below,
}: TableProps) {
  return (
    <section>
      <div className={styles.cloth}>
        <div className={styles.spot}>{children}</div>
      </div>
      <div className={styles.below}>{below}</div>
    </section>
  );
}
