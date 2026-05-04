export const calculateEconomicStrength = (x: number): number => {
  return Math.abs(x);
};

export const calculateSocialStrength = (y: number): number => {
  return Math.abs(y);
};

export const calculateBalanceRatio = (x: number, y: number): number => {
  const absX = Math.abs(x);
  const absY = Math.abs(y);
  const max = Math.max(absX, absY);

  if (max === 0) return 0;

  const min = Math.min(absX, absY);
  return 1 - min / max;
};
