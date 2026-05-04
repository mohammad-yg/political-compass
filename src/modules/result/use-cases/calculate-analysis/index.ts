import { CalculateAnalysis } from '../../types';

import { calculateAverageCoordinate } from './calculators/coordinates';
import { calculateDominantAxis } from './calculators/dominant-axis';
import {
  calculateIntensity,
  calculateDistanceFromCenter,
} from './calculators/intensity';
import { calculateQuadrant } from './calculators/quadrant';
import {
  calculateBalanceRatio,
  calculateEconomicStrength,
  calculateSocialStrength,
} from './calculators/strength';
import {
  calculateEconomicTendency,
  calculateSocialTendency,
} from './calculators/tendency';

const CENTER_THRESHOLD = 3;

export const calculateAnalysis: CalculateAnalysis = (args) => {
  let x = 0;
  let y = 0;

  if (args.answers && args.answers.length > 0) {
    [x, y] = calculateAverageCoordinate(args.answers);
  } else if (args.coordinate) {
    x = args.coordinate.x;
    y = args.coordinate.y;
  }

  const distanceFromCenter = calculateDistanceFromCenter(x, y);
  const intensity = calculateIntensity(x, y);

  return {
    coordinates: { x, y },
    quadrant: calculateQuadrant(x, y),
    intensity: intensity,
    dominantAxis: calculateDominantAxis(x, y),
    distanceFromCenter,
    isNearCenter: distanceFromCenter < CENTER_THRESHOLD,
    economicTendency: calculateEconomicTendency(x),
    socialTendency: calculateSocialTendency(y),
    balanceRatio: calculateBalanceRatio(x, y),
    economicStrength: calculateEconomicStrength(x),
    socialStrength: calculateSocialStrength(y),
  };
};
