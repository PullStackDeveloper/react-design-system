import type { CSSProperties } from 'react';
import { SIZES, type Size } from '../menu';
import styles from './Pizza.module.css';

type PizzaProps = { size: Size };

export function Pizza({ size }: PizzaProps) {
  const style = {
    '--pizza-scale': SIZES[size].scale,
  } as CSSProperties;

  return (
    <div className={styles.pizza} style={style} />
  );
}
