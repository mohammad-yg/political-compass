import {
  AnalysisContext,
  AnalysisDataRepository,
  GenerateContents,
  ResultContent,
} from '../../types';

import {
  findAuthorityAxis,
  findClosestCountries,
  findEconomicAxis,
  findHistoricalModels,
  findJusticeDefinition,
} from './finders';
import { findImpressiveCharacters } from './finders/find-impressive-characters';
import { findQuadrantTitle } from './finders/find-quadrant-title';
import { generateSimilarStatesContent } from './generators';
import { generateQuadrantDescription } from './generators/generate-quadrant-description';

export const createGenerateContent =
  (analysisRepository: AnalysisDataRepository): GenerateContents =>
  (context: AnalysisContext) => {
    const closesCountries = findClosestCountries(
      context,
      analysisRepository.countries()
    );

    return {
      authorityAxis: findAuthorityAxis(
        context,
        analysisRepository.authorityAxes()
      ),
      similarStatesText: generateSimilarStatesContent(closesCountries),
      economicAxis: findEconomicAxis(
        context,
        analysisRepository.economicAxes()
      ),
      historicalModels: findHistoricalModels(
        context,
        analysisRepository.historicalModels()
      ).map((_) => _.name),
      justiceDefinition: findJusticeDefinition(
        context,
        analysisRepository.justiceDefinitions()
      ),
      quadrantDescription: generateQuadrantDescription(
        context,
        analysisRepository.quadrantDescriptions()
      ),
      quadrantTitle: findQuadrantTitle(
        context,
        analysisRepository.quadrantTitles()
      ),
      impressiveCharacters: findImpressiveCharacters(
        context,
        analysisRepository.impressiveCharacters()
      ),
    } satisfies ResultContent;
  };
