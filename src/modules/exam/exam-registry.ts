import { questionRepository } from './repository/question-repository';
import {
  FinishExam,
  GetSavedProgress,
  InitExam,
  LoadQuestions,
  MergeProgress,
  QuestionRepository,
  SaveProgress,
  SubmitAnswers,
} from './types';
import { createFinishExam } from './use-cases/finishExam';
import { createGetSavedProgress } from './use-cases/getSavedProgress';
import { createInitExam } from './use-cases/initExam';
import { createLoadQuestions } from './use-cases/loadQuestions';
import { createMergeProgress } from './use-cases/mergeProgress';
import { createSaveProgress } from './use-cases/saveProgress';

import { appRegistry } from '@/src/lib/app-registry';

interface Dependencies {
  questionRepository?: QuestionRepository;
  loadQuestions?: LoadQuestions;
  submitAnswers?: SubmitAnswers;
  getSavedProgress?: GetSavedProgress;
  mergeProgress?: MergeProgress;
  initExam?: InitExam;
  finishExam?: FinishExam;
  saveProgress?: SaveProgress;
}

const dependencies: Dependencies = {};

export const examRegistry = {
  get questionRepository(): QuestionRepository {
    if (!dependencies.questionRepository) {
      dependencies.questionRepository = questionRepository();
    }

    return dependencies.questionRepository;
  },
  get loadQuestions(): LoadQuestions {
    if (!dependencies.loadQuestions) {
      dependencies.loadQuestions = createLoadQuestions(this.questionRepository);
    }

    return dependencies.loadQuestions;
  },
  get getSavedProgress(): GetSavedProgress {
    if (!dependencies.getSavedProgress) {
      dependencies.getSavedProgress = createGetSavedProgress(
        appRegistry.storageRepository
      );
    }

    return dependencies.getSavedProgress;
  },
  get mergeProgress(): MergeProgress {
    if (!dependencies.mergeProgress) {
      dependencies.mergeProgress = createMergeProgress(
        appRegistry.storageRepository
      );
    }

    return dependencies.mergeProgress;
  },
  get initExam(): InitExam {
    if (!dependencies.initExam) {
      dependencies.initExam = createInitExam({
        getSavedProgress: this.getSavedProgress,
        loadQuestions: this.loadQuestions,
        mergeProgress: this.mergeProgress,
      });
    }

    return dependencies.initExam;
  },
  get finishExam(): FinishExam {
    if (!dependencies.finishExam) {
      dependencies.finishExam = createFinishExam(appRegistry.storageRepository);
    }

    return dependencies.finishExam;
  },
  get saveProgress(): SaveProgress {
    if (!dependencies.saveProgress) {
      dependencies.saveProgress = createSaveProgress(
        appRegistry.storageRepository
      );
    }

    return dependencies.saveProgress;
  },
};
