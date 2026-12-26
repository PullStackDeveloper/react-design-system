import type { ReactNode } from 'react';
import { Stamp } from '../atoms/Stamp';
import styles from './Header.module.css';

type HeaderProps = {
  name: string;
  children: ReactNode;
};

export function Header({
  name,
  children,
}: HeaderProps) {
  return (
    <header className={styles.header}>
      <span className={styles.brand}>
        <Stamp />
        {name}
      </span>
      {children}
    </header>
  );
}
