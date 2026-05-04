const CENTER_THRESHOLD = 2;

export const calculateEconomicTendency = (
  x: number
): 'left' | 'right' | 'center' => {
  if (Math.abs(x) < CENTER_THRESHOLD) return 'center';
  return x < 0 ? 'left' : 'right';
};

export const calculateSocialTendency = (
  y: number
): 'authoritarian' | 'libertarian' | 'center' => {
  if (Math.abs(y) < CENTER_THRESHOLD) return 'center';
  return y > 0 ? 'authoritarian' : 'libertarian';
};
