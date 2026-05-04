import paths from '@/src/lib/paths';
import { Coordinate } from '@/src/types/coordinate-axis.types';

export const generateShareLink = (coordinate: Coordinate) => {
  return `${paths.result}?x=${coordinate.x}&y=${coordinate.y}`;
};
