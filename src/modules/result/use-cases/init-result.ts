import { CalculateAnalysis, GenerateContents, InitResult } from '../types';

import { generateShareData } from './generate-content/generators';

export const createInitResult =
  (
    calculateAnalysis: CalculateAnalysis,
    generateContents: GenerateContents
  ): InitResult =>
  async (args) => {
    const calcResult = calculateAnalysis(args);
    const content = generateContents(calcResult);
    const shareData = generateShareData({
      quadrantTitle: content.quadrantTitle,
      quadrantDescription: content.quadrantDescription?.text || '',
      coordinate: calcResult.coordinates,
    });

    return {
      success: true,
      data: {
        content,
        coordinate: calcResult.coordinates,
        quadrant: calcResult.quadrant,
        shareData,
      },
    };
  };
