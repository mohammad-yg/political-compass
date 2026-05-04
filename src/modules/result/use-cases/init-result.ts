import { Answer } from '../../exam/types';
import { CalculateAnalysis, GenerateContents, InitResult } from '../types';

import { generateShareLink } from './generate-share-link';

export const createInitResult =
  (
    calculateAnalysis: CalculateAnalysis,
    generateContents: GenerateContents
  ): InitResult =>
  async (answers: Answer[]) => {
    const calcResult = calculateAnalysis(answers);
    const content = generateContents(calcResult);
    const shareLink = generateShareLink(calcResult.coordinates);

    return {
      success: true,
      data: {
        content,
        coordinate: calcResult.coordinates,
        quadrant: calcResult.quadrant,
        shareLink,
      },
    };
  };
