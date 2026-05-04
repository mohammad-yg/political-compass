import { AnalysisContext, AnalysisDataCountry } from '../../../types';

export function findClosestCountries(
  context: AnalysisContext,
  allCountries: AnalysisDataCountry[]
) {
  const { coordinates } = context;

  const distances = allCountries.map((country) => {
    const dx = coordinates.x - country.economic;
    const dy = coordinates.y - country.social;
    const dist = Math.sqrt(dx * dx + dy * dy);
    return { ...country, distance: dist };
  });

  // Sort by distance
  const sortedCountries = distances.sort((a, b) => a.distance - b.distance);

  // Take up to 5 closest
  let closestCountries = sortedCountries.slice(0, 5);

  // If the 4th or 5th country (index 3, 4) has distance > 3, remove them
  closestCountries = closestCountries.filter(
    (c, i) => i < 3 || c.distance <= 3
  );

  // Remove the distance property for the return value
  return closestCountries.map((_) => _.name);
}
