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

import { Answer } from '@/src/modules/exam/types';

const CENTER_THRESHOLD = 3;

export const calculateAnalysis: CalculateAnalysis = (answers: Answer[]) => {
  // Calculate raw scores
  const [economicScore, socialScore] = calculateAverageCoordinate(answers);

  // Normalize to -10 to +10 range (adjust based on your scoring system)
  const x = Math.max(-10, Math.min(10, economicScore));
  const y = Math.max(-10, Math.min(10, socialScore));

  const distanceFromCenter = calculateDistanceFromCenter(x, y);
  const intensity = calculateIntensity(x, y);

  return {
    coordinates: { x, y },
    scores: {
      economic: economicScore,
      social: socialScore,
    },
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
