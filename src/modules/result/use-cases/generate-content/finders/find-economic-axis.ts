import { AnalysisContext, EconomicAxes } from '../../../types';

export const findEconomicAxis = (
  context: AnalysisContext,
  economicAxes: EconomicAxes
) => {
  const axis = economicAxes.find(
    (a) =>
      context.economicStrength >= a.range[0] &&
      context.economicStrength <= a.range[1]
  );

  if (!axis) {
    return {
      label: 'نامشخص',
      overview:
        'محور اقتصادی شما در بازه‌ای خارج از داده‌های تعریف‌شده قرار دارد.',
      strengths: [],
      weaknesses: [],
    };
  }

  return {
    label: axis.label,
    overview: axis.overview,
    strengths: axis.strengths,
    weaknesses: axis.weaknesses,
  };
};
