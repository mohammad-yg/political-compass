import { QuadrantType } from '../../../types';

export const calculateQuadrant = (x: number, y: number): QuadrantType => {
  if (y > 0) {
    return x < 0 ? 'auth-left' : 'auth-right';
  }
  return x < 0 ? 'lib-left' : 'lib-right';
};
