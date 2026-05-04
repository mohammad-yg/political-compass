import { AnalysisDataRepository } from '../types';
import {
  countriesDataSchema,
  quadrantDescriptionsSchema,
  economicAxesSchema,
  authorityAxesSchema,
  justiceDefinitionsSchema,
  historicalModelsSchema,
  quadrantTitlesSchema,
  charactersDataSchema,
} from '../validators';

import analysisData from '@/src/data/analysis.json';

export const createAnalysisDataRepository = (): AnalysisDataRepository => {
  return {
    countries: () => countriesDataSchema.parse(analysisData.countries),
    quadrantDescriptions: () => {
      const data = quadrantDescriptionsSchema.parse(
        analysisData.quadrant_descriptions
      );

      return {
        'auth-right': data.auth_right,
        'auth-left': data.auth_left,
        'lib-right': data.lib_right,
        'lib-left': data.lib_left,
      };
    },
    economicAxes: () => economicAxesSchema.parse(analysisData.economic_axes),
    authorityAxes: () => authorityAxesSchema.parse(analysisData.authority_axes),
    justiceDefinitions: () =>
      justiceDefinitionsSchema.parse(analysisData.justice_definitions),
    historicalModels: () => {
      const data = historicalModelsSchema.parse(analysisData.historical_models);

      return data.map((_) => ({
        status: _.status,
        name: _.name,
        description: _.description,
        economicTendency: _.economic_tendency,
        socialTendency: _.social_tendency,
      }));
    },
    quadrantTitles: () => {
      const data = quadrantTitlesSchema.parse(analysisData.quadrant_titles);

      return {
        'auth-right': data.auth_right,
        'auth-left': data.auth_left,
        'lib-right': data.lib_right,
        'lib-left': data.lib_left,
      };
    },
    impressiveCharacters: () => {
      const data = charactersDataSchema.parse(
        analysisData.impressive_characters
      );

      return data.map((char) => ({
        name: char.name,
        role: char.role,
        title: char.title,
        economicTendency: char.economic_tendency,
        socialTendency: char.social_tendency,
      }));
    },
  };
};
