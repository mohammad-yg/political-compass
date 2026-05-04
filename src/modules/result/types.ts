import { Answer } from '../exam/types';

import { Coordinate } from '@/src/types/coordinate-axis.types';
import { Result } from '@/src/utils/result';

export type InitResult = (answers: Answer[]) => Promise<
  Result<{
    coordinate: Coordinate;
    content: ResultContent;
    shareLink: string;
    quadrant: QuadrantType;
  }>
>;
export type GetStoredState = () =>
  | { status: 'in_progress' | 'invalid' }
  | { status: 'success'; answers: Answer[] };
export type CalculateAnalysis = (answers: Answer[]) => AnalysisContext;
export type GenerateContents = (context: AnalysisContext) => ResultContent;

export interface PoliticalCoordinates {
  x: number;
  y: number;
}

export type QuadrantType =
  | 'auth-left'
  | 'auth-right'
  | 'lib-left'
  | 'lib-right';

export type DominantAxis = 'economic' | 'social' | 'balanced';

export interface DimensionScores {
  economic: number;
  social: number;
}

export interface AnalysisContext {
  coordinates: PoliticalCoordinates;
  scores: DimensionScores;
  quadrant: QuadrantType;
  dominantAxis: DominantAxis;
  intensity: number;
  distanceFromCenter: number;
  economicStrength: number;
  socialStrength: number;
  balanceRatio: number;
  isNearCenter: boolean;
  economicTendency: 'left' | 'right' | 'center';
  socialTendency: 'authoritarian' | 'libertarian' | 'center';
}

export interface ResultContent {
  quadrantTitle: string;
  quadrantDescription: { title: string; text: string };
  economicAxis: {
    label: string;
    overview: string;
    strengths: string[];
    weaknesses: string[];
  };
  authorityAxis: {
    label: string;
    overview: string;
    strengths: string[];
    weaknesses: string[];
  };
  justiceDefinition: string;
  similarStatesText: string[];
  historicalModels: string[];
  impressiveCharacters: {
    alignedTheorists: CharacterInfo[];
    againstTheorists: CharacterInfo[];
    politics: CharacterInfo[];
  };
}

export interface ContentItem {
  text: string;
  emphasis?: 'high' | 'medium' | 'low';
}

export interface AnalysisDataRepository {
  countries: () => AnalysisDataCountry[];
  quadrantDescriptions: () => QuadrantDescriptions;
  economicAxes: () => EconomicAxes;
  authorityAxes: () => AuthorityAxes;
  justiceDefinitions: () => JusticeDefinitions;
  historicalModels: () => HistoricalModels;
  quadrantTitles: () => QuadrantTitlesData;
  impressiveCharacters: () => CharacterInfo[];
}

export type AnalysisDataCountry = {
  name: string;
  economic: number;
  social: number;
};

export type QuadrantDescriptions = Record<QuadrantType, string>;

export type EconomicAxis = {
  label: string;
  range: [number, number];
  overview: string;
  strengths: string[];
  weaknesses: string[];
};
export type EconomicAxes = EconomicAxis[];

export type AuthorityAxis = {
  label: string;
  range: [number, number];
  overview: string;
  strengths: string[];
  weaknesses: string[];
};

export type AuthorityAxes = AuthorityAxis[];

export interface JusticeDefinition {
  range: { x: [number, number]; y: [number, number] };
  text: string;
}

export type JusticeDefinitions = Array<JusticeDefinition>;

export type EconomicTendency = 'left' | 'center' | 'right';
export type SocialTendency = 'libertarian' | 'center' | 'authoritarian';

export type HistoricalModel = {
  economicTendency: EconomicTendency;
  socialTendency: SocialTendency;
  status: 'success' | 'failed' | 'unknown';
  name: string;
  description: string;
};

export type HistoricalModels = Array<HistoricalModel>;

export type QuadrantTitlesData = Record<QuadrantType, string>;

type CharacterRole = 'politician' | 'theorist';

export type CharacterInfo = {
  name: string;
  title: string;
  role: CharacterRole;
  economicTendency: EconomicTendency;
  socialTendency: SocialTendency;
};
