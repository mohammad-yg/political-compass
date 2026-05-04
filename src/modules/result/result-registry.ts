import { createAnalysisDataRepository } from './repository/analysisDataRepository';
import {
  AnalysisDataRepository,
  CalculateAnalysis,
  GenerateContents,
  GetStoredState,
  InitResult,
} from './types';
import { calculateAnalysis } from './use-cases/calculate-analysis';
import { createGenerateContent } from './use-cases/generate-content';
import { createGetStoredState } from './use-cases/get-stored-state';
import { createInitResult } from './use-cases/init-result';

import { appRegistry } from '@/src/lib/app-registry';

interface Dependencies {
  analysisDataRepository?: AnalysisDataRepository;

  initResult?: InitResult;
  getStoredState?: GetStoredState;
  calculateAnalysis?: CalculateAnalysis;
  generateContent?: GenerateContents;
}

const dependencies: Dependencies = {};

export const resultRegistry = {
  get analysisDataRepository(): AnalysisDataRepository {
    if (!dependencies.analysisDataRepository)
      dependencies.analysisDataRepository = createAnalysisDataRepository();

    return dependencies.analysisDataRepository;
  },
  get getStoredState(): GetStoredState {
    if (!dependencies.getStoredState)
      dependencies.getStoredState = createGetStoredState(
        appRegistry.storageRepository
      );

    return dependencies.getStoredState;
  },
  get calculateAnalysis(): CalculateAnalysis {
    if (!dependencies.calculateAnalysis)
      dependencies.calculateAnalysis = calculateAnalysis;

    return dependencies.calculateAnalysis;
  },
  get generateContent(): GenerateContents {
    if (!dependencies.generateContent)
      dependencies.generateContent = createGenerateContent(
        this.analysisDataRepository
      );

    return dependencies.generateContent;
  },
  get initResult(): InitResult {
    if (!dependencies.initResult)
      dependencies.initResult = createInitResult(
        this.calculateAnalysis,
        this.generateContent
      );

    return dependencies.initResult;
  },
};
