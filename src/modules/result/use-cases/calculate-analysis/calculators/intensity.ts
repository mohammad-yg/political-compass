export const calculateIntensity = (x: number, y: number): number => {
  return Math.sqrt(x * x + y * y);
};

export const calculateDistanceFromCenter = calculateIntensity;
