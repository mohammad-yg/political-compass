import { AnalysisContext, AuthorityAxes } from '../../../types';

export const findAuthorityAxis = (
  context: AnalysisContext,
  authAxes: AuthorityAxes
) => {
  const socialStrength = context.socialStrength;

  const axis =
    authAxes.find(
      (a) => socialStrength >= a.range[0] && socialStrength <= a.range[1]
    ) || authAxes[0];

  return {
    label: axis.label,
    overview: axis.overview,
    strengths: axis.strengths,
    weaknesses: axis.weaknesses,
  };
};
