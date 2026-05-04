import { DominantAxis } from '../../../types';

const BALANCE_THRESHOLD = 2;

export const calculateDominantAxis = (x: number, y: number): DominantAxis => {
  const absX = Math.abs(x);
  const absY = Math.abs(y);
  const diff = Math.abs(absX - absY);

  if (diff < BALANCE_THRESHOLD) {
    return 'balanced';
  }

  return absX > absY ? 'economic' : 'social';
};
