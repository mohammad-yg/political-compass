import { AnalysisContext, HistoricalModels } from '../../../types';

export const findHistoricalModels = (
  context: AnalysisContext,
  allModels: HistoricalModels
) => {
  const { economicTendency, socialTendency } = context;
  return allModels.filter(
    (model) =>
      model.economicTendency === economicTendency &&
      model.socialTendency === socialTendency
  );
};
