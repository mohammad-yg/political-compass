import { AnalysisContext, QuadrantTitlesData } from '../../../types';

export const findQuadrantTitle = (
  context: AnalysisContext,
  quadrantTitles: QuadrantTitlesData
): string => {
  return quadrantTitles[context.quadrant];
};
