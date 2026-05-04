import { AnalysisContext, ResultContent } from '../../../types';
import { QuadrantDescriptions } from '../../../types';

export const generateQuadrantDescription = (
  context: AnalysisContext,
  descriptions: QuadrantDescriptions
): ResultContent['quadrantDescription'] => {
  const { quadrant } = context;

  let title = '';
  switch (quadrant) {
    case 'auth-left':
      title = 'چپ اقتدارگرا';
      break;
    case 'auth-right':
      title = 'راست اقتدارگرا';
      break;
    case 'lib-left':
      title = 'چپ آزادی‌خواه';
      break;
    case 'lib-right':
      title = 'راست آزادی‌خواه';
      break;
  }

  const text = descriptions[quadrant] || '';

  return { title, text };
};
