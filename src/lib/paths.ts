import { Coordinate } from '../types/coordinate-axis.types';

const paths = {
  landing: '/landing',
  exam: '/exam',
  result: '/result',
  share: ({ x, y }: Coordinate) => `/share?x=${x}&y=${y}`,
};

export default paths;
