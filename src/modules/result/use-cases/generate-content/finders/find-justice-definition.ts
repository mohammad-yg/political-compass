import { AnalysisContext, JusticeDefinitions } from '../../../types';

export const findJusticeDefinition = (
  context: AnalysisContext,
  justiceDefinitions: JusticeDefinitions
) => {
  const { x, y } = context.coordinates;

  // Find the first justice definition whose range contains the coordinate
  const found = justiceDefinitions.find(
    (def) =>
      x >= def.range.x[0] &&
      x <= def.range.x[1] &&
      y >= def.range.y[0] &&
      y <= def.range.y[1]
  );

  // If not found, fallback to a default string
  return found ? found.text : '';
};
