import { createAnalysisDataRepository } from '../repository/analysisDataRepository';
import { AnalysisContext, ResultContent } from '../types';
import { createGenerateContent } from '../use-cases/generate-content';

/**
 * Generates ResultContent on the server, given an AnalysisContext.
 */
export const generateContentInServer = async (
  context: AnalysisContext
): Promise<ResultContent> => {
  const analysisRepository = createAnalysisDataRepository();
  const generateContent = createGenerateContent(analysisRepository);
  return generateContent(context);
};
