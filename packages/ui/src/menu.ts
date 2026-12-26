export type Size = 'S' | 'M' | 'L';

type SizeInfo = { inches: number; scale: number };

export const SIZES: Record<Size, SizeInfo> = {
  S: { inches: 10, scale: 0.78 },
  M: { inches: 12, scale: 0.89 },
  L: { inches: 14, scale: 1 },
};
