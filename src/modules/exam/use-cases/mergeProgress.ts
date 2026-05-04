import { MergeProgress, QuestionWithAnswer, SavedProgress } from '../types';

import { StorageRepository } from '@/src/lib/storage/types';

export const createMergeProgress =
  (storageRepository: StorageRepository): MergeProgress =>
  (questions: QuestionWithAnswer[], saved: SavedProgress) => {
    const isValid =
      (questions as any[]).length === saved.answers.length &&
      (questions as any[]).every((q, i) => q.id === saved.answers[i].id);

    if (!isValid) {
      storageRepository.remove('exam');
      return { questions, isValid: false };
    }

    const merged = (questions as any[]).map((q, i) => ({
      ...q,
      value: saved.answers[i].value,
    }));

    return { questions: merged, isValid: true };
  };
